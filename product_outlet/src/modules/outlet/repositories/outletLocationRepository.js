// src/modules/outlet/repositories/outletLocationRepository.js

import OutletLocation from '../models/OutletLocation.js';

export const create = async (data) => {
  return await OutletLocation.create(data);
};

export const findAll = async () => {
  return await OutletLocation.findAll();
};

export const findById = async (id) => {
  return await OutletLocation.findByPk(id);
};

export const findByOutletId = async (outletId) => {
  return await OutletLocation.findAll({ where: { outlet_id: outletId } });
};

export const update = async (id, data) => {
  const record = await OutletLocation.findByPk(id);
  if (!record) return null;
  return await record.update(data);
};

export const remove = async (id) => {
  const record = await OutletLocation.findByPk(id);
  if (!record) return null;
  await record.destroy();
  return true;
};