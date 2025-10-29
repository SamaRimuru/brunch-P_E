import express from 'express';
import {
  create,
  getById,
  login,
  update,
  inactivate
} from '../controllers/userController.js';


const router = express.Router();

// Rotas base: /users
router.post('/', create);
router.post('/login', login);
router.get('/:id', getById);
router.patch('/:id', update);
router.patch('/:id/inactivate', inactivate);

export default router;
