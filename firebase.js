const admin = require('firebase-admin');

// Verifica se as variáveis de ambiente necessárias existem
if (!process.env.FIREBASE_PROJECT_ID || !process.env.FIREBASE_PRIVATE_KEY || !process.env.FIREBASE_CLIENT_EMAIL) {
  console.error('Erro: Variáveis de ambiente do Firebase não configuradas.');
  process.exit(1); // Encerra o processo se faltarem credenciais
}

// Inicializa o app do Firebase Admin com as variáveis de ambiente
// É crucial converter as quebras de linha literais '\n' em quebras de linha reais
admin.initializeApp({
  credential: admin.credential.cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
  }),
});

console.log('Firebase Admin inicializado com sucesso.');

module.exports = admin;