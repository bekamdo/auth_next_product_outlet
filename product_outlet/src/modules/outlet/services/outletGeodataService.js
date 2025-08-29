// src/modules/outlet/services/outletGeodataService.js

import * as OutletGeodataRepository from '../repositories/outletGeodataRepository.js';

export const createOutletGeodata = async (data) => {
  return await OutletGeodataRepository.create(data);
};

export const getAllOutletGeodata = async () => {
  return await OutletGeodataRepository.findAll();
};

export const getOutletGeodataById = async (id) => {
  return await OutletGeodataRepository.findById(id);
};

export const getGeodataByOutletId = async (outletId) => {
  return await OutletGeodataRepository.findByOutletId(outletId);
};

export const updateOutletGeodata = async (id, data) => {
  return await OutletGeodataRepository.update(id, data);
};

export const deleteOutletGeodata = async (id) => {
  return await OutletGeodataRepository.remove(id);
};