// src/modules/outlet/services/outletContactsService.js

import * as OutletContactsRepository from '../repositories/outletContactsRepository.js';

export const createOutletContact = async (data) => {
  return await OutletContactsRepository.create(data);
};

export const getAllOutletContacts = async () => {
  return await OutletContactsRepository.findAll();
};

export const getOutletContactById = async (id) => {
  return await OutletContactsRepository.findById(id);
};

export const getContactsByOutletId = async (outletId) => {
  return await OutletContactsRepository.findByOutletId(outletId);
};

export const updateOutletContact = async (id, data) => {
  return await OutletContactsRepository.update(id, data);
};

export const deleteOutletContact = async (id) => {
  return await OutletContactsRepository.remove(id);
};