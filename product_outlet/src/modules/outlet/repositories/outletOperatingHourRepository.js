//src/modules/outlet/repositories/outletOperatingHourRepository.js

import OutletOperatingHour from '../models/OutletOperatingHour.js';


export const create = async (data) => {
  return await OutletOperatingHour.create(data);
};

export const findAll = async () => {
  return await OutletOperatingHour.findAll();
};

export const findById = async (id) => {
  return await OutletOperatingHour.findByPk(id);
};

export const update = async (id, data) => {
  const record = await OutletOperatingHour.findByPk(id);
  if (!record) return null;
  return await record.update(data);
};

export const remove = async (id) => {
  const record = await OutletOperatingHour.findByPk(id);
  if (!record) return null;
  return await record.destroy();
};
