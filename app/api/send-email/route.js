import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase-admin';
import nodemailer from 'nodemailer';
import { decryptPassword } from '@/lib/utils';

export async function POST(request) {
  try {
    const { userId, to, subject, body, attachments = [] } = await request.json();

    if (!userId || !to || !subject || !body) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Get user data
    const userDoc = await db.collection('users').doc(userId).get();
    if (!userDoc.exists) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const userData = userDoc.data();
    
    if (!userData.gmailAppPassword) {
      return NextResponse.json(
        { error: 'Gmail App Password not configured' },
        { status: 400 }
      );
    }

    // Check subscription (if pricing is enabled)
    const configDoc = await db.collection('appConfig').doc('main').get();
    const appConfig = configDoc.exists ? configDoc.data() : { pricingEnabled: false };

    if (appConfig.pricingEnabled) {
      if (userData.subscriptionType === 'payperuse') {
        // Charge per email (future implementation with PayU)
      } else if (userData.subscriptionType !== 'free') {
        if (userData.subscriptionExpiry && new Date(userData.subscriptionExpiry) < new Date()) {
          return NextResponse.json(
            { error: 'Subscription expired' },
            { status: 403 }
          );
        }
      }
    }

    // Setup email transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: userData.email,
        pass: userData.gmailAppPassword
      }
    });

    // Send email
    const mailOptions = {
      from: userData.email,
      to,
      subject,
      text: body
    };

    try {
      await transporter.sendMail(mailOptions);

      // Save to sent emails
      await db.collection('sentEmails').add({
        userId,
        to,
        from: userData.email,
        subject,
        body,
        attachments,
        status: 'sent',
        sentAt: new Date().toISOString()
      });

      return NextResponse.json({ success: true, message: 'Email sent successfully' });

    } catch (emailError) {
      console.error('Email sending error:', emailError);
      
      // Save failed email
      await db.collection('sentEmails').add({
        userId,
        to,
        from: userData.email,
        subject,
        body,
        attachments,
        status: 'failed',
        sentAt: new Date().toISOString(),
        error: emailError.message
      });

      return NextResponse.json(
        { error: 'Failed to send email', details: emailError.message },
        { status: 500 }
      );
    }

  } catch (error) {
    console.error('Send email API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
