import express from 'express'
import {
  create,
  list,
  getById,
  update,
  inactivate,
} from './controllers/sensorController.js'

const router = express.Router()

// Rotas base: /sensors
router.post('/', create)
router.get('/', list)
router.get('/:id', getById)
router.patch('/:id', update)
router.patch('/:id/inactivate', inactivate)

export default router
