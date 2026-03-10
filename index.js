const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rotas
app.use('/api/ai', require('./routes/ai'));
app.use('/api/documents', require('./routes/documents'));
app.use('/api/payment', require('./routes/payment'));
app.use('/api/ai', require('./routes/ai-text')); // junto com a rota de correção
app.use('/api/user', require('./routes/user'));

const cors = require('cors');
app.use(cors({
  origin: 'https://tcc-saas.web.app' // ou seu domínio do Firebase
}));

// Webhook do Stripe precisa do body cru
app.post('/webhook/stripe', express.raw({ type: 'application/json' }), require('./routes/payment').webhook);

app.get('/', (req, res) => res.send('API TCC SaaS funcionando!'));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
