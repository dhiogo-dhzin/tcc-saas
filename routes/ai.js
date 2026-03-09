const express = require('express');
const OpenAI = require('openai'); // nova forma de importar
const authenticate = require('../middleware/auth');
const { hasActiveSubscription } = require('../models/user');

const router = express.Router();

// Inicializa o OpenAI com a chave da API
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post('/correct-code', authenticate, async (req, res) => {
  const { code, language } = req.body;
  const firebaseUid = req.user.uid;

  // Verificar assinatura ativa
  const active = await hasActiveSubscription(firebaseUid);
  if (!active) {
    return res.status(403).json({ error: 'Recurso disponível apenas para assinantes ativos.' });
  }

  const prompt = `Você é um revisor de código especializado. Analise o código ${language} abaixo e retorne um JSON com:
  - "errors": lista de erros encontrados (strings)
  - "suggestions": lista de sugestões de melhoria (strings)
  - "correctedCode": o código corrigido completo (string)

  Código:
  ${code}`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4', // ou 'gpt-3.5-turbo' se quiser economizar
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
      max_tokens: 1500,
    });

    const content = completion.choices[0].message.content;
    // Tentar extrair JSON da resposta (às vezes a IA inclui texto extra)
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    const result = jsonMatch ? JSON.parse(jsonMatch[0]) : { error: 'Resposta inválida' };
    res.json(result);
  } catch (error) {
    console.error('Erro OpenAI:', error);
    res.status(500).json({ error: 'Erro ao processar com IA' });
  }
});

module.exports = router;
