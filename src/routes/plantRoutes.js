// src/routes/plantRoutes.js
import express from 'express';
import {
  createPlantController,
  getAllPlantsController,
  getPlantByIdController,
  updatePlantController,
  inactivatePlantController
} from '../controllers/plantController.js';

const router = express.Router();

router.post('/', createPlantController);
router.get('/', getAllPlantsController);
router.get('/:id', getPlantByIdController);
router.put('/:id', updatePlantController);
router.patch('/:id/inactivate', inactivatePlantController);

export default router;
