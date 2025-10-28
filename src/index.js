// src/index.js
import express from 'express'
import dotenv from 'dotenv'
import userRoutes from './routes/userRoutes.js' // corrigido

dotenv.config()

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/users', userRoutes)

app.get('/', (req, res) => {
  res.json({
    ok: true,
    env: process.env.NODE_ENV || 'development',
    message: 'API de usuários rodando'
  })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`)
})
