const express = require('express');
const authenticate = require('../middleware/auth');
const pool = require('../db');

const router = express.Router();

// Criar novo documento
router.post('/', authenticate, async (req, res) => {
  const { title, content } = req.body;
  const firebaseUid = req.user.uid;

  const user = await pool.query('SELECT id FROM users WHERE firebase_uid = $1', [firebaseUid]);
  const userId = user.rows[0]?.id;

  if (!userId) return res.status(404).json({ error: 'Usuário não encontrado' });

  const result = await pool.query(
    'INSERT INTO documents (user_id, title, content) VALUES ($1, $2, $3) RETURNING *',
    [userId, title, content]
  );
  res.json(result.rows[0]);
});

// Listar documentos do usuário
router.get('/', authenticate, async (req, res) => {
  const firebaseUid = req.user.uid;
  const user = await pool.query('SELECT id FROM users WHERE firebase_uid = $1', [firebaseUid]);
  const userId = user.rows[0]?.id;

  const result = await pool.query('SELECT * FROM documents WHERE user_id = $1 ORDER BY updated_at DESC', [userId]);
  res.json(result.rows);
});

// Buscar documento por ID
router.get('/:id', authenticate, async (req, res) => {
  const { id } = req.params;
  const result = await pool.query('SELECT * FROM documents WHERE id = $1', [id]);
  if (result.rows.length === 0) return res.status(404).json({ error: 'Documento não encontrado' });
  res.json(result.rows[0]);
});

// Atualizar documento
router.put('/:id', authenticate, async (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;
  await pool.query(
    'UPDATE documents SET title = $1, content = $2, updated_at = NOW() WHERE id = $3',
    [title, content, id]
  );
  res.json({ success: true });
});

// Deletar documento
router.delete('/:id', authenticate, async (req, res) => {
  const { id } = req.params;
  await pool.query('DELETE FROM documents WHERE id = $1', [id]);
  res.json({ success: true });
});

module.exports = router;