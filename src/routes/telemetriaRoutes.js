// src/routes/telemetriaRoutes.js
import express from 'express';
import {
  criarTelemetria,
  listarTodas,
  buscarPorDispositivo,
  buscarPorPeriodoController,
  estatisticas
} from '../controllers/telemetriaController.js';

const router = express.Router();

// POST /telemetria
router.post('/', criarTelemetria);

// GET /telemetria
router.get('/', listarTodas);

// GET /telemetria/device/:device_id
router.get('/device/:device_id', buscarPorDispositivo);

// GET /telemetria/period?inicio=2025-01-01&fim=2025-01-02
router.get('/period', buscarPorPeriodoController);

// GET /telemetria/stats
router.get('/stats', estatisticas);

export default router;
