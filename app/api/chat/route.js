import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase-admin';
import { GoogleGenerativeAI } from '@google/generative-ai';

const getGeminiApiKey = async () => {
  try {
    const configDoc = await db.collection('appConfig').doc('main').get();
    if (configDoc.exists) {
      const config = configDoc.data();
      const keys = config.geminiApiKeys || [];
      if (keys.length > 0) {
        const currentIndex = config.currentApiKeyIndex || 0;
        return { key: keys[currentIndex], index: currentIndex, totalKeys: keys.length };
      }
    }
  } catch (error) {
    console.error('Error fetching Gemini API key from config:', error);
  }
  
  return { key: process.env.EMERGENT_LLM_KEY, index: 0, totalKeys: 1 };
};

const rotateApiKey = async (currentIndex, totalKeys) => {
  try {
    const nextIndex = (currentIndex + 1) % totalKeys;
    await db.collection('appConfig').doc('main').update({
      currentApiKeyIndex: nextIndex
    });
  } catch (error) {
    console.error('Error rotating API key:', error);
  }
};

export async function POST(request) {
  try {
    const { userId, message } = await request.json();

    if (!userId || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Get user data and memory
    const userDoc = await db.collection('users').doc(userId).get();
    const memoryDoc = await db.collection('userMemory').doc(userId).get();
    
    const userData = userDoc.data();
    const memoryData = memoryDoc.exists ? memoryDoc.data() : null;

    // Get conversation history
    const conversationsRef = db.collection('conversations');
    const conversationQuery = await conversationsRef
      .where('userId', '==', userId)
      .orderBy('updatedAt', 'desc')
      .limit(1)
      .get();

    let conversationId = null;
    let conversationHistory = [];

    if (!conversationQuery.empty) {
      const doc = conversationQuery.docs[0];
      conversationId = doc.id;
      conversationHistory = doc.data().messages || [];
    }

    // Build system prompt
    const systemPrompt = `You are a professional email assistant helping ${userData?.displayName || 'the user'}. Your job is to:

1. Help compose professional emails through natural conversation
2. Ask clarifying questions to understand:
   - Who should receive the email (recipient email addresses)
   - Purpose of the email
   - Any specific details needed
   - Whether attachments are needed

3. Generate clean, professional emails without:
   - Emojis
   - Special formatting characters
   - \n or escape sequences
   - Robotic phrases

4. Output emails in this format:
To: [email]
From: ${userData?.email}
Subject: [subject]

Dear [Name],

[Email body in natural, professional tone]

Best regards,
${userData?.displayName}

User Context:
- Name: ${userData?.displayName}
- Education: ${userData?.educationLevel}
- Email: ${userData?.email}
${memoryData?.notes?.length > 0 ? `\n- Notes: ${memoryData.notes.map(n => `${n.key}: ${n.value}`).join(', ')}` : ''}

Always respond in Hindi when the user writes in Hindi, and in English when they write in English.`;

    // Get Gemini API key
    const { key: apiKey, index: keyIndex, totalKeys } = await getGeminiApiKey();
    
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Gemini API key not configured. Please add it in the owner panel.' },
        { status: 500 }
      );
    }

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

      // Build chat history
      const history = conversationHistory.slice(-10).map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }]
      }));

      const chat = model.startChat({
        history,
        generationConfig: {
          maxOutputTokens: 1000,
          temperature: 0.7
        }
      });

      const result = await chat.sendMessage(systemPrompt + '\n\nUser: ' + message);
      const reply = result.response.text();

      // Save conversation
      const newMessage = {
        role: 'user',
        content: message,
        timestamp: new Date().toISOString()
      };

      const assistantMessage = {
        role: 'assistant',
        content: reply,
        timestamp: new Date().toISOString()
      };

      if (conversationId) {
        await db.collection('conversations').doc(conversationId).update({
          messages: [...conversationHistory, newMessage, assistantMessage],
          updatedAt: new Date().toISOString()
        });
      } else {
        await db.collection('conversations').add({
          userId,
          messages: [newMessage, assistantMessage],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        });
      }

      return NextResponse.json({ reply });

    } catch (error) {
      console.error('Gemini API error:', error);
      
      // If rate limit error, rotate key
      if (error.message?.includes('quota') || error.message?.includes('rate limit')) {
        await rotateApiKey(keyIndex, totalKeys);
      }
      
      return NextResponse.json(
        { error: 'AI service temporarily unavailable. Please try again.' },
        { status: 500 }
      );
    }

  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
