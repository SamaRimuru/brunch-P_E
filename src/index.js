// src/index.js
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

// Rotas
import userRoutes from './routes/userRoutes.js';
import plantRoutes from './routes/plantRoutes.js'; // 👈 adicione esta linha

dotenv.config();

const app = express();

// ✅ Habilita CORS (permite requisições do app React Native)
app.use(cors({
  origin: '*', // durante o desenvolvimento pode deixar assim
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Middleware para interpretar JSON e formulários
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rotas
app.use('/users', userRoutes);
app.use('/plants', plantRoutes); // 👈 registre as rotas de planta

// Rota raiz de teste
app.get('/', (req, res) => {
  res.json({
    ok: true,
    env: process.env.NODE_ENV || 'development',
    message: 'API rodando 🚀'
  });
});

// Porta padrão (3000)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Servidor rodando na porta ${PORT}`);
});
