// backend/routes/ai-text.js
const express = require('express');
const OpenAI = require('openai');
const authenticate = require('../middleware/auth');
const { hasActiveSubscription } = require('../models/user');

const router = express.Router();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

router.post('/generate-text', authenticate, async (req, res) => {
  const { prompt } = req.body;
  const firebaseUid = req.user.uid;

  // Opcional: verificar assinatura (comente para teste)
  // const active = await hasActiveSubscription(firebaseUid);
  // if (!active) {
  //   return res.status(403).json({ error: 'Recurso disponível apenas para assinantes ativos.' });
  // }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo', // ou 'gpt-4' se tiver acesso
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 500,
    });

    const text = completion.choices[0].message.content;
    res.json({ text });
  } catch (error) {
    console.error('Erro OpenAI:', error);
    res.status(500).json({ error: 'Erro ao gerar texto' });
  }
});

module.exports = router;