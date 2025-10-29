// src/models/telemetriaModel.js
import db from '../config/db.js';

/**
 * Salva um novo registro de telemetria no banco de dados.
 * @param {Object} dado - { device_id, sensor_id, plant_id, value, unit }
 */
export async function salvarTelemetria(dado) {
  try {
    const { device_id, sensor_id, plant_id, value, unit } = dado;

    if (!device_id || !sensor_id || !plant_id || value === undefined || !unit) {
      throw new Error('Campos obrigatórios faltando');
    }

    const query = `
      INSERT INTO sensor_readings (device_id, sensor_id, plant_id, value, unit)
      VALUES (?, ?, ?, ?, ?)
    `;

    await db.execute(query, [device_id, sensor_id, plant_id, value, unit]);
    return { success: true };
  } catch (error) {
    console.error('❌ Erro ao salvar telemetria:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Lista todos os registros de telemetria.
 */
export async function listarTelemetrias() {
  try {
    const [rows] = await db.execute(`
      SELECT * FROM sensor_readings ORDER BY timestamp DESC
    `);
    return rows;
  } catch (error) {
    console.error('❌ Erro ao listar telemetrias:', error);
    return [];
  }
}

/**
 * Busca registros por dispositivo.
 */
export async function buscarPorDevice(device_id) {
  try {
    const [rows] = await db.execute(`
      SELECT * FROM sensor_readings WHERE device_id = ? ORDER BY timestamp DESC
    `, [device_id]);
    return rows;
  } catch (error) {
    console.error('❌ Erro ao buscar por device:', error);
    return [];
  }
}

/**
 * Busca registros por intervalo de tempo.
 */
export async function buscarPorPeriodo(inicio, fim) {
  try {
    const [rows] = await db.execute(`
      SELECT * FROM sensor_readings 
      WHERE timestamp BETWEEN ? AND ?
      ORDER BY timestamp ASC
    `, [inicio, fim]);
    return rows;
  } catch (error) {
    console.error('❌ Erro ao buscar por período:', error);
    return [];
  }
}

/**
 * Calcula estatísticas básicas (min, max, média).
 */
export async function calcularEstatisticas() {
  try {
    const [rows] = await db.execute(`
      SELECT 
        COUNT(*) AS total,
        MIN(value) AS min_value,
        MAX(value) AS max_value,
        AVG(value) AS avg_value
      FROM sensor_readings
    `);
    return rows[0];
  } catch (error) {
    console.error('❌ Erro ao calcular estatísticas:', error);
    return null;
  }
}
