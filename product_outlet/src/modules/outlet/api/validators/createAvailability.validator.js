// src/modules/outlet/api/validators/createAvailability.validator.js

import Joi from 'joi';

const createAvailabilitySchema = Joi.object({
  outletId: Joi.string().uuid().required(),
  productId: Joi.string().uuid().required(),
  price: Joi.number().positive().required(),
  currency: Joi.string().default('KES'),
  availability: Joi.string().valid('in_stock', 'out_of_stock', 'discontinued').default('in_stock'),
});

export default createAvailabilitySchema;
