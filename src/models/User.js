// /models/userModel.js
import pool from '../config/db.js'
import bcrypt from 'bcryptjs'

const TABLE = 'user'

export async function createUser({ name, email, password, role = 'USER' }) {
  const hashedPassword = await bcrypt.hash(password, 10)
  const sql = `INSERT INTO ${TABLE} (name, email, password, role) VALUES (?, ?, ?, ?)`
  const [result] = await pool.execute(sql, [name, email, hashedPassword, role])
  return { id: result.insertId, name, email, role }
}

export async function getUserById(id) {
  const sql = `SELECT id, name, email, role, is_active, created_at FROM ${TABLE} WHERE id = ?`
  const [rows] = await pool.execute(sql, [id])
  return rows[0] || null
}

export async function getUserByEmail(email) {
  const sql = `SELECT * FROM ${TABLE} WHERE email = ?`
  const [rows] = await pool.execute(sql, [email])
  return rows[0] || null
}

export async function updateUser(id, { name, email, password, role, is_active }) {
  const fields = []
  const values = []

  if (name) { fields.push('name = ?'); values.push(name) }
  if (email) { fields.push('email = ?'); values.push(email) }
  if (password) { 
    const hashedPassword = await bcrypt.hash(password, 10)
    fields.push('password = ?')
    values.push(hashedPassword)
  }
  if (role) { fields.push('role = ?'); values.push(role) }
  if (is_active != null) { fields.push('is_active = ?'); values.push(is_active) }

  if (fields.length === 0) return null

  const sql = `UPDATE ${TABLE} SET ${fields.join(', ')} WHERE id = ?`
  values.push(id)
  const [result] = await pool.execute(sql, values)
  return result.affectedRows > 0 ? await getUserById(id) : null
}

// Função para inativar usuário (não deletar)
export async function inactivateUser(id) {
  const sql = `UPDATE ${TABLE} SET is_active = 0 WHERE id = ?`
  const [result] = await pool.execute(sql, [id])
  return result.affectedRows > 0 ? await getUserById(id) : null
}


export async function verifyUser(email, plainPassword) {
  const user = await getUserByEmail(email)
  if (!user) return null
  const match = await bcrypt.compare(plainPassword, user.password)
  return match ? user : null
}
