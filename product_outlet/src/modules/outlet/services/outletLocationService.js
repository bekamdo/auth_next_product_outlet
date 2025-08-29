// src/modules/outlet/services/outletLocationService.js

import * as OutletLocationRepository from '../repositories/outletLocationRepository.js';

export const createOutletLocation = async (data) => {
  return await OutletLocationRepository.create(data);
};

export const getAllOutletLocations = async () => {
  return await OutletLocationRepository.findAll();
};

export const getOutletLocationById = async (id) => {
  return await OutletLocationRepository.findById(id);
};

export const getLocationsByOutletId = async (outletId) => {
  return await OutletLocationRepository.findByOutletId(outletId);
};

export const updateOutletLocation = async (id, data) => {
  return await OutletLocationRepository.update(id, data);
};

export const deleteOutletLocation = async (id) => {
  return await OutletLocationRepository.remove(id);
};