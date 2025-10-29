import pool from '../config/db.js'

const TABLE = 'sensors'

// Criar novo sensor
export async function createSensor({ name, type }) {
  const sql = `INSERT INTO ${TABLE} (name, type) VALUES (?, ?)`
  const [result] = await pool.execute(sql, [name, type])
  return { id: result.insertId, name, type, is_active: true }
}

// Buscar todos os sensores ativos
export async function getAllSensors() {
  const sql = `SELECT * FROM ${TABLE} WHERE is_active = TRUE`
  const [rows] = await pool.execute(sql)
  return rows
}

// Buscar sensor por ID
export async function getSensorById(id) {
  const sql = `SELECT * FROM ${TABLE} WHERE id = ?`
  const [rows] = await pool.execute(sql, [id])
  return rows[0] || null
}

// Atualizar nome/tipo
export async function updateSensor(id, { name, type }) {
  const fields = []
  const values = []

  if (name) { fields.push('name = ?'); values.push(name) }
  if (type) { fields.push('type = ?'); values.push(type) }

  if (fields.length === 0) return null

  const sql = `UPDATE ${TABLE} SET ${fields.join(', ')} WHERE id = ?`
  values.push(id)

  const [result] = await pool.execute(sql, values)
  return result.affectedRows > 0 ? await getSensorById(id) : null
}

// Inativar sensor (sem deletar)
export async function inactivateSensor(id) {
  const sql = `UPDATE ${TABLE} SET is_active = FALSE WHERE id = ?`
  const [result] = await pool.execute(sql, [id])
  return result.affectedRows > 0 ? await getSensorById(id) : null
}
