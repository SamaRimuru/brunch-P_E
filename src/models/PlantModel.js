// src/models/Plant.js
import db from '../config/db.js'

// Criar planta
export const createPlant = async ({ name, ideal_temp_min, ideal_temp_max, ideal_hum_min, ideal_hum_max, ideal_ph_min, ideal_ph_max, created_by }) => {
  const [result] = await db.query(
    `INSERT INTO plant 
    (name, ideal_temp_min, ideal_temp_max, ideal_hum_min, ideal_hum_max, ideal_ph_min, ideal_ph_max, created_by)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [name, ideal_temp_min, ideal_temp_max, ideal_hum_min, ideal_hum_max, ideal_ph_min, ideal_ph_max, created_by]
  )
  return { id: result.insertId, name, ideal_temp_min, ideal_temp_max, ideal_hum_min, ideal_hum_max, ideal_ph_min, ideal_ph_max, created_by }
}

// Obter todas as plantas ativas
export const getAllPlants = async () => {
  const [rows] = await db.query(`SELECT * FROM plant WHERE is_active = TRUE`)
  return rows
}

// Obter planta por ID
export const getPlantById = async (id) => {
  const [rows] = await db.query(`SELECT * FROM plant WHERE id = ?`, [id])
  return rows[0]
}

// Atualizar planta
export const updatePlant = async (id, data) => {
  const fields = []
  const values = []

  for (const [key, value] of Object.entries(data)) {
    fields.push(`${key} = ?`)
    values.push(value)
  }

  values.push(id)

  const [result] = await db.query(
    `UPDATE plant SET ${fields.join(', ')} WHERE id = ?`,
    values
  )

  return result.affectedRows > 0
}

// Inativar planta
export const inactivatePlant = async (id) => {
  const [result] = await db.query(
    `UPDATE plant SET is_active = FALSE WHERE id = ?`,
    [id]
  )
  return result.affectedRows > 0
}
