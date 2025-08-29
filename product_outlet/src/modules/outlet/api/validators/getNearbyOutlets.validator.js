// src/modules/outlet/validators/getNearbyOutlets.validator.js
import Joi from 'joi';

export const getNearbyOutletsSchema = Joi.object({
  lat: Joi.number().min(-90).max(90).required(),
  lng: Joi.number().min(-180).max(180).required(),
  radius: Joi.number().positive().default(5) // default radius in km
});
