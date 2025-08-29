// src/modules/outlet/api/v1/controllers/outletProductAvailabilityController.js

import asyncHandler from 'express-async-handler';
import * as service from '../../../services/outletProductAvailabilityService.js';
import OutletProductAvailability from '../../../models/outletProductAvailability.js'; 

// Create a new link between outlet and product
export const createAvailability = asyncHandler(async (req, res) => {
  // the big question on how to link the two
  const newRecord = await service.create(req.body);
  res.status(201).json(newRecord);
});

// Get all outlet-product links
export const getAllAvailabilities = asyncHandler(async (_req, res) => {
  const data = await service.getAll();
  res.status(200).json(data);
});

// Get a specific availability by ID
export const getAvailabilityById = asyncHandler(async (req, res) => {
  const data = await service.getById(req.params.id);
  if (!data) return res.status(404).json({ message: 'Not found' });
  res.status(200).json(data);
});

// Update availability
export const updateAvailability = asyncHandler(async (req, res) => {
  const updated = await service.update(req.params.id, req.body);
  if (!updated) return res.status(404).json({ message: 'Not found' });
  res.status(200).json(updated);
});

// Delete by ID
export const deleteAvailability = asyncHandler(async (req, res) => {
  const success = await service.remove(req.params.id);
  if (!success) return res.status(404).json({ message: 'Not found' });
  res.status(204).send();
});

// Unlink product from outlet
export const unlinkProductFromOutlet = asyncHandler(async (req, res) => {
  const { outletId, productId } = req.params;

  const deletedCount = await OutletProductAvailability.destroy({
    where: { outletId, productId },
  });

  if (deletedCount === 0) {
    return res.status(404).json({ message: 'Link not found.' });
  }

  res.status(200).json({ message: 'Product unlinked from outlet successfully.' });
});
