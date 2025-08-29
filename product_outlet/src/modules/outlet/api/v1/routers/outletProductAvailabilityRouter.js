// src/modules/outlet/api/v1/routers/outletProductAvailabilityRouter.js

import express from 'express';
import {
  createAvailability,
  getAllAvailabilities,
  getAvailabilityById,
  updateAvailability,
  deleteAvailability,
  unlinkProductFromOutlet,
} from '../controllers/outletProductAvailabilityController.js';

const router = express.Router();

// Order matters – more specific routes first
router.delete('/outlets/:outletId/products/:productId', unlinkProductFromOutlet);

router.post('/', createAvailability);
router.get('/', getAllAvailabilities);
router.get('/:id', getAvailabilityById);
router.put('/:id', updateAvailability);
router.delete('/:id', deleteAvailability);

export default router;
