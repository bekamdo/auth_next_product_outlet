// src/modules/outlet/api/validators/bulkUpload.validator.js

import Joi from 'joi'

const bulkOutletItemSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().allow(''),
  address: Joi.string().required(),
  region: Joi.string().required(),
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

const bulkUploadSchema = Joi.array().items(bulkOutletItemSchema).min(1)

export default bulkUploadSchema

