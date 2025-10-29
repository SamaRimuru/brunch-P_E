import {
  createUser,
  getUserById,
  getUserByEmail,
  updateUser,
  inactivateUser,
  verifyUser
} from '../models/UserModel.js'

// Criar novo usuário
export async function create(req, res) {
  try {
    const { name, email, password, role } = req.body
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Nome, email e senha são obrigatórios.' })
    }

    const existing = await getUserByEmail(email)
    if (existing) {
      return res.status(409).json({ error: 'Email já cadastrado.' })
    }

    const newUser = await createUser({ name, email, password, role })
    return res.status(201).json(newUser)
  } catch (error) {
    console.error('Erro ao criar usuário:', error)
    return res.status(500).json({ error: 'Erro interno do servidor.' })
  }
}

// Listar usuário por ID
export async function getById(req, res) {
  try {
    const { id } = req.params
    const user = await getUserById(id)
    if (!user) return res.status(404).json({ error: 'Usuário não encontrado.' })
    res.json(user)
  } catch (error) {
    console.error('Erro ao buscar usuário:', error)
    res.status(500).json({ error: 'Erro interno do servidor.' })
  }
}

// Login simples (verificar usuário)
export async function login(req, res) {
  try {
    const { email, password } = req.body
    if (!email || !password)
      return res.status(400).json({ error: 'Email e senha são obrigatórios.' })

    const user = await verifyUser(email, password)
    if (!user)
      return res.status(401).json({ error: 'Credenciais inválidas.' })

    // ⚠️ Aqui futuramente você pode gerar um token JWT
    res.json({ message: 'Login bem-sucedido.', user })
  } catch (error) {
    console.error('Erro ao fazer login:', error)
    res.status(500).json({ error: 'Erro interno do servidor.' })
  }
}

// Atualizar usuário
export async function update(req, res) {
  try {
    const { id } = req.params
    const updated = await updateUser(id, req.body)
    if (!updated) return res.status(404).json({ error: 'Usuário não encontrado.' })
    res.json(updated)
  } catch (error) {
    console.error('Erro ao atualizar usuário:', error)
    res.status(500).json({ error: 'Erro interno do servidor.' })
  }
}

// Inativar usuário
export async function inactivate(req, res) {
  try {
    const { id } = req.params
    const result = await inactivateUser(id)
    if (!result) return res.status(404).json({ error: 'Usuário não encontrado.' })
    res.json({ message: 'Usuário inativado com sucesso.' })
  } catch (error) {
    console.error('Erro ao inativar usuário:', error)
    res.status(500).json({ error: 'Erro interno do servidor.' })
  }
}
