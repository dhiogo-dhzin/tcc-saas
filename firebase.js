const admin = require('firebase-admin');
const serviceAccount = require('./tcc-saas-firebase-adminsdk-fbsvc-07e8436048.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

module.exports = admin;