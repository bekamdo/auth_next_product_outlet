// src/modules/outlet/services/OutletOperatingHourervice.js

import * as repo from '../repositories/outletOperatingHourRepository.js';
console.log('repo:', repo);

export const createOutletOperatingHour = async (data) => {
  return await repo.create(data);
};

export const getAllOutletOperatingHour = async () => {
  return await repo.findAll();
};

export const getOutletOperatingHourById = async (id) => {
  return await repo.findById(id);
};

export const updateOutletOperatingHour = async (id, data) => {
  return await repo.update(id, data);
};

export const deleteOutletOperatingHour = async (id) => {
  return await repo.remove(id);
};
