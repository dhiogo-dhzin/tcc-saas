
const admin = require('firebase-admin');
const serviceAccount = require('./caminho/para/seu-json.json'); // ou variáveis

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});
module.exports = admin;