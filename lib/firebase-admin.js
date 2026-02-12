import admin from 'firebase-admin';

if (!admin.apps.length) {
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

  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    storageBucket: 'chandlai-media.appspot.com'
  });
}

const db = admin.firestore();
const auth = admin.auth();
const storage = admin.storage();

export { admin, db, auth, storage };
