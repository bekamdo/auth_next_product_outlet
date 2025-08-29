// src/modules/outlet/repositories/outletContactsRepository.js

import OutletContacts from '../models/OutletContacts.js';

export const create = async (data) => {
  return await OutletContacts.create(data);
};

export const findAll = async () => {
  return await OutletContacts.findAll();
};

export const findById = async (id) => {
  return await OutletContacts.findByPk(id);
};

export const findByOutletId = async (outletId) => {
  return await OutletContacts.findAll({ where: { outlet_id: outletId } });
};

export const update = async (id, data) => {
  const record = await OutletContacts.findByPk(id);
  if (!record) return null;
  return await record.update(data);
};

export const remove = async (id) => {
  const record = await OutletContacts.findByPk(id);
  if (!record) return null;
  await record.destroy();
  return true;
};