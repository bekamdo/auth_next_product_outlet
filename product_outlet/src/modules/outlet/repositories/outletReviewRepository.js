// src/modules/outlet/repositories/outletReviewRepository.js

import OutletReview from '../models/OutletReview.js';

export const create = async (data) => {
  return await OutletReview.create(data);
};

export const findAll = async () => {
  return await OutletReview.findAll();
};

export const findById = async (id) => {
  return await OutletReview.findByPk(id);
};

export const findByOutletId = async (outletId) => {
  return await OutletReview.findAll({ where: { outlet_id: outletId } });
};

export const update = async (id, data) => {
  const record = await OutletReview.findByPk(id);
  if (!record) return null;
  return await record.update(data);
};

export const remove = async (id) => {
  const record = await OutletReview.findByPk(id);
  if (!record) return null;
  await record.destroy();
  return true;
};