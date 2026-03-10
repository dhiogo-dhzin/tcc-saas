const admin = require('../firebase');

async function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Token não fornecido' });

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    req.user = decoded; // contém uid, email, etc.
    next();
  } catch {
    res.status(401).json({ error: 'Token inválido' });
  }
}

module.exports = authenticate;