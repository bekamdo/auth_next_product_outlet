// src/modules/outlet/api/validators/updateOutlet.validator.js

import Joi from 'joi'

const updateOutletSchema = Joi.object({
  name: Joi.string(),
  description: Joi.string().allow(''),
  address: Joi.string(),
  region: Joi.string(),
  certifications: Joi.array().items(Joi.string()),
  contactEmail: Joi.string().email(),
  isVerified: Joi.boolean(),
  status: Joi.string().valid('active', 'archived'),
  location: Joi.object({
    type: Joi.string().valid('Point').required(),
    coordinates: Joi.array()
      .items(Joi.number().min(-180).max(180)) // [longitude, latitude]
      .length(2)
      .required(),
  }),
}).min(1) // Require at least one field to update

export default updateOutletSchema
