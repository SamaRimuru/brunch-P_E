
// src/controllers/telemetriaController.js
import {
  salvarTelemetria,
  listarTelemetrias,
  buscarPorDevice,
  buscarPorPeriodo,
  calcularEstatisticas
} from '../models/TelemetriaModel.js';

/**
 * Controller para salvar dados de telemetria (POST /telemetria)
 */
export async function criarTelemetria(req, res) {
  try {
    const { device_id, sensor_id, plant_id, value, unit } = req.body;

    if (!device_id || !sensor_id || !plant_id || value === undefined || !unit) {
      return res.status(400).json({ error: 'Campos obrigatórios faltando.' });
    }

    const resultado = await salvarTelemetria({ device_id, sensor_id, plant_id, value, unit });

    if (!resultado.success) {
      return res.status(500).json({ error: resultado.error });
    }

    res.status(201).json({ message: 'Telemetria salva com sucesso.' });
  } catch (error) {
    console.error('Erro em criarTelemetria:', error);
    res.status(500).json({ error: 'Erro interno no servidor.' });
  }
}

/**
 * Controller para listar todas as telemetrias
 */
export async function listarTodas(req, res) {
  const dados = await listarTelemetrias();
  res.json(dados);
}

/**
 * Controller para buscar por device
 */
export async function buscarPorDispositivo(req, res) {
  const { device_id } = req.params;
  const dados = await buscarPorDevice(device_id);
  res.json(dados);
}

/**
 * Controller para buscar por período
 */
export async function buscarPorPeriodoController(req, res) {
  try {
    const { inicio, fim } = req.query;
    if (!inicio || !fim) {
      return res.status(400).json({ error: 'Parâmetros "inicio" e "fim" são obrigatórios (ISO 8601).' });
    }

    const dados = await buscarPorPeriodo(new Date(inicio), new Date(fim));
    res.json(dados);
  } catch (error) {
    console.error('Erro em buscarPorPeriodoController:', error);
    res.status(500).json({ error: 'Erro interno.' });
  }
}

/**
 * Controller para retornar estatísticas
 */
export async function estatisticas(req, res) {
  const stats = await calcularEstatisticas();
  if (!stats) {
    return res.status(404).json({ error: 'Sem registros para análise.' });
  }
  res.json(stats);
}

