// src/modules/outlet/services/outletReviewService.js

import * as OutletReviewRepository from '../repositories/outletReviewRepository.js';

export const createOutletReview = async (data) => {
  return await OutletReviewRepository.create(data);
};

export const getAllOutletReviews = async () => {
  return await OutletReviewRepository.findAll();
};

export const getOutletReviewById = async (id) => {
  return await OutletReviewRepository.findById(id);
};

export const getReviewsByOutletId = async (outletId) => {
  return await OutletReviewRepository.findByOutletId(outletId);
};

export const updateOutletReview = async (id, data) => {
  return await OutletReviewRepository.update(id, data);
};

export const deleteOutletReview = async (id) => {
  return await OutletReviewRepository.remove(id);
};