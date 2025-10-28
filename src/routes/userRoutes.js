// /routes/userRoutes.js
import express from 'express'
import { 
  createUser, 
  getUserById, 
  getUserByEmail, 
  updateUser, 
  inactivateUser, 
  verifyUser 
} from '../models/User.js'

const router = express.Router()

// Criar usuário
router.post('/', async (req, res) => {
  try {
    const { name, email, password, role } = req.body
    const user = await createUser({ name, email, password, role })
    res.status(201).json(user)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: err.message })
  }
})

// Obter usuário por ID
router.get('/:id', async (req, res) => {
  try {
    const user = await getUserById(req.params.id)
    if (!user) return res.status(404).json({ message: 'Usuário não encontrado' })
    res.json(user)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Atualizar usuário
router.put('/:id', async (req, res) => {
  try {
    const updated = await updateUser(req.params.id, req.body)
    if (!updated) return res.status(404).json({ message: 'Usuário não encontrado ou nada para atualizar' })
    res.json(updated)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Inativar usuário
router.patch('/:id/inactivate', async (req, res) => {
  try {
    const user = await inactivateUser(req.params.id)
    if (!user) return res.status(404).json({ message: 'Usuário não encontrado' })
    res.json({ message: 'Usuário inativado', user })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Login simples (verificação de senha)
// Login simples (verificação de senha)
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await verifyUser(email, password)

    if (!user) {
      return res.status(401).json({ message: 'Email ou senha inválidos' })
    }

    // Verifica se o usuário está ativo
    if (user.is_active === 0) {
      return res.status(403).json({ message: 'Usuário inativo. Contate o administrador.' })
    }

    res.json({ message: 'Login bem-sucedido', user })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: err.message })
  }
})


export default router
