// src/modules/outlet/repositories/outletGeodataRepository.js

import OutletGeodata from '../models/OutletGeodata.js';

export const create = async (data) => {
  return await OutletGeodata.create(data);
};

export const findAll = async () => {
  return await OutletGeodata.findAll();
};

export const findById = async (id) => {
  return await OutletGeodata.findByPk(id);
};

export const findByOutletId = async (outletId) => {
  return await OutletGeodata.findOne({ where: { outlet_id: outletId } });
};

export const update = async (id, data) => {
  const record = await OutletGeodata.findByPk(id);
  if (!record) return null;
  return await record.update(data);
};

export const remove = async (id) => {
  const record = await OutletGeodata.findByPk(id);
  if (!record) return null;
  await record.destroy();
  return true;
};