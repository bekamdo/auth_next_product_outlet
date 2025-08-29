// src/modules/outlet/api/validators/createOutlet.validator.js

import Joi from 'joi'

const createOutletSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().allow(''),
  address: Joi.string().required(),
  region: Joi.string().required(),
  county: Joi.string(),        // ← added
  subCounty: Joi.string(),     // ← added
  ward: Joi.string(),          // ← added
  zone: Joi.string(),          // ← added
  latitude: Joi.number(),      // ← added
  longitude: Joi.number(),     // ← added
  type: Joi.string(),          // ← added
  certifications: Joi.array().items(Joi.string()).default([]),
  contactEmail: Joi.string().email().required(),
  isVerified: Joi.boolean().default(false),
  status: Joi.string().valid('active', 'archived').default('active'),
  location: Joi.object({
    type: Joi.string().valid('Point').required(),
    coordinates: Joi.array()
      .items(Joi.number().min(-180).max(180)) // [longitude, latitude]
      .length(2)
      .required(),
  }).required(),
})

export default createOutletSchema
