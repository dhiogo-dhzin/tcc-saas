 
const express = require('express');
const authenticate = require('../middleware/auth');
const { findOrCreateUser } = require('../models/user');

const router = express.Router();

// Rota para obter dados do usuário logado (cria se não existir)
router.get('/me', authenticate, async (req, res) => {
  const firebaseUid = req.user.uid;
  const email = req.user.email;
  const name = req.user.name || email.split('@')[0]; // nome padrão a partir do email

  try {
    const user = await findOrCreateUser(firebaseUid, email, name);
    res.json(user);
  } catch (error) {
    console.error('Erro ao buscar/criar usuário:', error);
    res.status(500).json({ error: 'Erro interno' });
  }
});

module.exports = router;