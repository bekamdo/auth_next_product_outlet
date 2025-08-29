// src/modules/outlet/api/v1/controllers/OutletOperatingHourController.js
import asyncHandler from 'express-async-handler';
import * as service from '../../../services/OutletOperatingHourService.js';

const OutletOperatingHourController = {
  create: asyncHandler(async (req, res) => {
    const result = await service.createOutletOperatingHour(req.body);
    res.status(201).json({
      success: true,
      message: 'Operating hour created successfully.',
      data: result
    });
  }),

  getAll: asyncHandler(async (req, res) => {
    const results = await service.getAllOutletOperatingHour();
    res.status(200).json({
      success: true,
      message: 'Operating hours retrieved successfully.',
      data: results
    });
  }),

  getById: asyncHandler(async (req, res) => {
    const result = await service.getOutletOperatingHourById(req.params.id);
    if (!result) {
      return res.status(404).json({
        success: false,
        message: `Operating hour with ID ${req.params.id} not found.`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Operating hour retrieved successfully.',
      data: result
    });
  }),

  update: asyncHandler(async (req, res) => {
    const result = await service.updateOutletOperatingHour(req.params.id, req.body);
    if (!result) {
      return res.status(404).json({
        success: false,
        message: `Cannot update. Operating hour with ID ${req.params.id} not found.`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Operating hour updated successfully.',
      data: result
    });
  }),

  remove: asyncHandler(async (req, res) => {
    const result = await service.deleteOutletOperatingHour(req.params.id);
    if (!result) {
      return res.status(404).json({
        success: false,
        message: `Cannot delete. Operating hour with ID ${req.params.id} not found.`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Operating hour deleted successfully.'
    });
  })
};

export default OutletOperatingHourController;
