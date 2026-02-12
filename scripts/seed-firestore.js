const admin = require('firebase-admin');

const serviceAccount = {
  type: 'service_account',
  project_id: 'chandlai-media',
  private_key_id: '34acc878f53af64effa63c9cfb351a52b5333a65',
  private_key: '-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQC1cNtt93/AFlbf\nf/Ic4Z2OD3THvjw8JN2tBDDrVGjE8SqWp3FvSmAKORD83bDz3MZup8vD1XSZTG2p\nvMYVqsoZdLTQ6DBhEEIGpjTmy6p00h454Ajb1/KXdOKvXsucOwkoe0zj9ccusrGf\n8eE7i2FL/cnRnKKfrxgTOp0ATVbehXzDTFPKeUIr9GBpLke0hZuAS3o/HkaqrTcF\nt/XPtok7V5P9BdJDhMRHHzdemlS9Jh7Fx1MQFOgR5w9+ShXqbDp8Ss3wdzvw6dsS\n1xDc9XWgJqyUAXET71TeE4/Jt7Bd0vUomRNyO133VDdXD2aR1HgmMezbax+oGoFx\nopFkv455AgMBAAECggEABep+fx8KK3BXCA3PDkXFej2zBjXD10aw8yyfLzcm/N/r\nrnKaemFbkQ3ECeitFcB5uF8wf8vIk9yH+Vg6QbfaQ9r4L9UYSbvq2TZnZGyY29sD\niQnO5CMuCeXx47u0qh0LKwadLtQjWNiS/db4S/WbGCwX3eWscEY4Y90eBCXhapsz\nzuFkNds2+rFvdpfcSfxzP3sXqw0Z0+dG/chFRhgYksG8DRtatdcJB0FSWdHXqz9W\nYy3KSvGLT/T3o+Me3VhMo/x7ztGUMNgNUVsO+OlZKZqbl9HQEOYULgs1xsEhNSiJ\n2EmppS5sO+Qanr/Mp6q3aGrOLaWKuCRaMeJMJJwY8QKBgQDkDKqNEba7BmCCymI1\n/JFEGtnldiXvzaPlo1cCuwPl+mCfTyiudN7NZ2T4T/JMC4E8BhCHt7rhXegkK42z\ncn3k6eK/J8Z/OGDAH7CTs4x6YHBbtyTsoEa1k6dTEcZXw5C7lv1IgskuEnszB/F9\nteXT/dMXCB58t+SyeCyOK/O0qQKBgQDLrcmk6HrJaGgqHCFWN9+Wdv+plVGLtc3N\n6RBNO3+/QouMER2KNsGIzUQjwW+2vTvsfukKEB28TnX1v5LrE2nGrMNH8BLWk8Hq\notapfeQwIb6Wp9SrTUo9TwS0pMksHzGG91VykhziRShDkQ/f2R4HUnCk7B3imwXk\ngqYvMzJdUQKBgQDEwMTZB0Jvo/XaggAv8ePnLX93gPMELZjNhJqKiY24eseoSySf\nN8gO0bkEn/09bOOoRNc4MOV0kY+6vTT5cLt7p+rw38Fbe+nFeNHg7RUzdEccaiva\nWAIJoQXJHtnQWLNjlcabK/Ok418VzTGmMyzCNQlNoryjAAm5jQNr+jG+WQKBgHoW\nriw/fnqELwwu2HzJ+ShEJHQOoVbRn4+yCKeC5sxKo0NObxqOP+w0voeAR+qN/AGD\nAUWa63gYv/SS5QosFNeWb2gLq/8bir2O5oWqhMGlOI0uBPi516pwVy3BKSVdfV6d\nm4aVtuKa+cumhJF1n95buFHjhvZyXlHfTqY0VhhBAoGBAJ6HIK3fTDmRBqEZKOaj\nYNQ/G9QfJ33TCc3fecnRY3lEfIgpcS9zTCPJdlEVfpWg4fgcD4ff/b3N4Yy3BDiS\nTYKRB8We9iqLYIsNJnxUplcFDQtzYLI1EbRyy+71mzBjNAkJTzTo9Ifxb84kZ3uG\n2vJfKrpMWdzFPFh6CPykKvQ7\n-----END PRIVATE KEY-----\n',
  client_email: 'firebase-adminsdk-fbsvc@chandlai-media.iam.gserviceaccount.com',
  client_id: '117233408213565168477',
  auth_uri: 'https://accounts.google.com/o/oauth2/auth',
  token_uri: 'https://oauth2.googleapis.com/token',
  auth_provider_x509_cert_url: 'https://www.googleapis.com/oauth2/v1/certs',
  client_x509_cert_url: 'https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-fbsvc%40chandlai-media.iam.gserviceaccount.com',
  universe_domain: 'googleapis.com'
};

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

const db = admin.firestore();

const templates = [
  {
    category: 'Job Application',
    title: 'Software Developer Application',
    subject: 'Application for Software Developer Position',
    body: 'Dear Hiring Manager,\n\nI am writing to express my strong interest in the Software Developer position at your esteemed organization. With my background in computer science and hands-on experience in full-stack development, I am confident in my ability to contribute effectively to your team.\n\nI have developed several projects using modern technologies including React, Node.js, and Python. My passion for clean code and problem-solving drives me to continuously learn and improve.\n\nI have attached my resume for your review and would welcome the opportunity to discuss how my skills align with your needs.\n\nThank you for considering my application.\n\nBest regards'
  },
  {
    category: 'Follow-up',
    title: 'Job Application Follow-up',
    subject: 'Following Up on My Application',
    body: 'Dear Hiring Manager,\n\nI hope this email finds you well. I am writing to follow up on my application for the position I submitted last week.\n\nI remain very interested in the opportunity and would appreciate any update on the status of my application. I am eager to discuss how my qualifications align with the role.\n\nPlease let me know if you need any additional information from my end.\n\nThank you for your time and consideration.\n\nBest regards'
  },
  {
    category: 'Networking',
    title: 'Professional Introduction',
    subject: 'Connecting and Learning',
    body: 'Dear [Name],\n\nI hope this message finds you well. My name is [Your Name], and I am currently [your position/student status].\n\nI came across your profile and was impressed by your work in [their field]. I am particularly interested in [specific area] and would love to learn from your experience.\n\nWould you be open to a brief conversation sometime? I would greatly appreciate any insights you could share.\n\nThank you for considering my request.\n\nBest regards'
  },
  {
    category: 'Inquiry',
    title: 'Internship Inquiry',
    subject: 'Inquiry About Internship Opportunities',
    body: 'Dear Sir/Madam,\n\nI hope this email finds you well. I am a [year] student at [university] majoring in [subject], and I am writing to inquire about potential internship opportunities at your organization.\n\nI am particularly interested in gaining practical experience in [field/department]. I believe that working with your team would provide valuable learning experiences that complement my academic studies.\n\nI have attached my resume for your reference. I would be grateful for any guidance or information about current or upcoming opportunities.\n\nThank you for your time.\n\nBest regards'
  },
  {
    category: 'Thank You',
    title: 'Post-Interview Thank You',
    subject: 'Thank You for the Interview Opportunity',
    body: 'Dear [Interviewer Name],\n\nThank you for taking the time to meet with me yesterday regarding the [position] role. I truly enjoyed our conversation and learning more about the team and the exciting projects you are working on.\n\nOur discussion reinforced my enthusiasm for this opportunity. I am confident that my skills and passion align well with the role, and I am eager to contribute to your team.\n\nPlease do not hesitate to reach out if you need any additional information from me.\n\nThank you again for your consideration.\n\nBest regards'
  },
  {
    category: 'Request',
    title: 'Letter of Recommendation Request',
    subject: 'Request for Letter of Recommendation',
    body: 'Dear Professor [Name],\n\nI hope you are doing well. I am reaching out to ask if you would be willing to write a letter of recommendation for me as I apply for [program/job/opportunity].\n\nI greatly valued your [course name] class and believe your perspective on my academic abilities and work ethic would strengthen my application significantly.\n\nThe deadline for submission is [date]. I would be happy to provide any additional information you might need.\n\nThank you very much for considering my request.\n\nBest regards'
  },
  {
    category: 'Business',
    title: 'Partnership Proposal',
    subject: 'Exploring Partnership Opportunities',
    body: 'Dear [Name],\n\nI hope this message finds you well. I am reaching out to explore potential partnership opportunities between our organizations.\n\nI believe there is significant synergy between [your company] and [their company], particularly in [specific area]. A collaboration could bring mutual benefits and create value for both our clients.\n\nI would welcome the opportunity to discuss this further at your convenience. Please let me know if you would be interested in scheduling a call.\n\nThank you for your consideration.\n\nBest regards'
  },
  {
    category: 'Cold Outreach',
    title: 'Service Introduction',
    subject: 'Introducing [Your Service]',
    body: 'Dear [Name],\n\nI hope this email finds you well. My name is [Your Name], and I specialize in [your service/product].\n\nI noticed that [their company] is focused on [their area], and I believe our services could help you [specific benefit]. We have helped similar organizations achieve [results].\n\nI would love to share more about how we can support your goals. Would you be open to a brief conversation?\n\nThank you for your time.\n\nBest regards'
  },
  {
    category: 'Information',
    title: 'Course Information Request',
    subject: 'Inquiry About [Course/Program Name]',
    body: 'Dear Admissions Team,\n\nI am writing to inquire about the [course/program name] offered at your institution. I am very interested in pursuing this program and would like to learn more about the curriculum, admission requirements, and application process.\n\nSpecifically, I would appreciate information about:\n- Admission deadlines\n- Required qualifications\n- Fee structure\n- Available scholarships\n\nI would also be grateful if you could share any brochures or additional materials.\n\nThank you for your assistance.\n\nBest regards'
  },
  {
    category: 'Meeting',
    title: 'Meeting Request',
    subject: 'Request for Meeting',
    body: 'Dear [Name],\n\nI hope you are doing well. I would like to request a meeting with you to discuss [topic/purpose].\n\nI believe a conversation would be beneficial for [reason]. I am flexible with my schedule and can adjust to your availability.\n\nWould you be available for a meeting sometime next week? I estimate we would need about [duration] for our discussion.\n\nPlease let me know what works best for you.\n\nThank you.\n\nBest regards'
  }
];

async function seedDatabase() {
  try {
    console.log('Starting database seeding...');

    // Initialize appConfig
    await db.collection('appConfig').doc('main').set({
      pricingEnabled: false,
      monthlyPrice: 199,
      annualPrice: 599,
      perEmailPrice: 5,
      geminiApiKeys: [],
      currentApiKeyIndex: 0,
      updatedAt: new Date().toISOString()
    });
    console.log('✓ App config created');

    // Add templates
    const batch = db.batch();
    templates.forEach((template) => {
      const docRef = db.collection('templates').doc();
      batch.set(docRef, {
        ...template,
        createdAt: new Date().toISOString()
      });
    });
    await batch.commit();
    console.log(`✓ ${templates.length} templates added`);

    console.log('\nDatabase seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
