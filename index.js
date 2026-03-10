const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Configuração do CORS (permitir apenas seu frontend no Firebase)
app.use(cors({
  origin: 'https://tcc-saas.web.app' // substitua pelo seu domínio real se for outro
}));

// Middleware para interpretar JSON
app.use(express.json());

// Rotas
app.use('/api/ai', require('./routes/ai'));          // correção de código
app.use('/api/ai', require('./routes/ai-text'));     // geração de texto (pode juntar em um arquivo só, mas funciona)
app.use('/api/documents', require('./routes/documents'));
app.use('/api/payment', require('./routes/payment'));
app.use('/api/user', require('./routes/user'));

// Webhook do Stripe precisa do body cru (raw)
app.post('/webhook/stripe', express.raw({ type: 'application/json' }), require('./routes/payment').webhook);

// Rota de teste
app.get('/', (req, res) => res.send('API TCC SaaS funcionando!'));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
