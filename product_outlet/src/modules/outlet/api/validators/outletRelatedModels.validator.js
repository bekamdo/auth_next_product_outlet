// src/modules/outlet/api/validators/outletRelatedModels.validator.js

import Joi from 'joi';

// Contact validation schema
export const createContactSchema = Joi.object({
  contact_type: Joi.string().required().valid('phone', 'email', 'fax', 'website', 'other'),
  value: Joi.string().required(),
  is_primary: Joi.boolean().default(false),
  notes: Joi.string().allow('', null)
});

export const updateContactSchema = Joi.object({
  contact_type: Joi.string().valid('phone', 'email', 'fax', 'website', 'other'),
  value: Joi.string(),
  is_primary: Joi.boolean(),
  notes: Joi.string().allow('', null)
}).min(1);

// Location validation schema
export const createLocationSchema = Joi.object({
  address_line1: Joi.string().required(),
  address_line2: Joi.string().allow('', null),
  city: Joi.string().required(),
  region: Joi.string().allow('', null),
  country: Joi.string().required(),
  postal_code: Joi.string().allow('', null),
  latitude: Joi.number().min(-90).max(90).allow(null),
  longitude: Joi.number().min(-180).max(180).allow(null),
  is_primary: Joi.boolean().default(false)
});

export const updateLocationSchema = Joi.object({
  address_line1: Joi.string(),
  address_line2: Joi.string().allow('', null),
  city: Joi.string(),
  region: Joi.string().allow('', null),
  country: Joi.string(),
  postal_code: Joi.string().allow('', null),
  latitude: Joi.number().min(-90).max(90).allow(null),
  longitude: Joi.number().min(-180).max(180).allow(null),
  is_primary: Joi.boolean()
}).min(1);

// Operating hours validation schema
export const createOperatingHourSchema = Joi.object({
  day_of_week: Joi.number().integer().min(0).max(6).required(),
  open_time: Joi.string().pattern(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).allow(null),
  close_time: Joi.string().pattern(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).allow(null),
  is_closed: Joi.boolean().default(false),
  notes: Joi.string().allow('', null)
});

export const updateOperatingHourSchema = Joi.object({
  day_of_week: Joi.number().integer().min(0).max(6),
  open_time: Joi.string().pattern(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).allow(null),
  close_time: Joi.string().pattern(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).allow(null),
  is_closed: Joi.boolean(),
  notes: Joi.string().allow('', null)
}).min(1);

// Product availability validation schema
export const createProductAvailabilitySchema = Joi.object({
  product_id: Joi.string().uuid().required(),
  price: Joi.number().min(0).allow(null),
  stock_status: Joi.string().valid('in_stock', 'out_of_stock', 'limited', 'discontinued').default('in_stock')
});

export const updateProductAvailabilitySchema = Joi.object({
  product_id: Joi.string().uuid(),
  price: Joi.number().min(0).allow(null),
  stock_status: Joi.string().valid('in_stock', 'out_of_stock', 'limited', 'discontinued')
}).min(1);

// Review validation schema
export const createReviewSchema = Joi.object({
  user_id: Joi.string().uuid().required(),
  rating: Joi.number().integer().min(1).max(5).required(),
  title: Joi.string().max(200).allow('', null),
  comment: Joi.string().max(1000).allow('', null),
  status: Joi.string().valid('pending', 'approved', 'rejected').default('pending')
});

export const updateReviewSchema = Joi.object({
  user_id: Joi.string().uuid(),
  rating: Joi.number().integer().min(1).max(5),
  title: Joi.string().max(200).allow('', null),
  comment: Joi.string().max(1000).allow('', null),
  status: Joi.string().valid('pending', 'approved', 'rejected')
}).min(1);

// Geodata validation schema
export const createGeodataSchema = Joi.object({
  elevation: Joi.number().allow(null),
  timezone: Joi.string().allow('', null),
  country_code: Joi.string().length(2).allow('', null),
  region_code: Joi.string().allow('', null),
  place_id: Joi.string().allow('', null),
  formatted_address: Joi.string().allow('', null),
  additional_info: Joi.object().allow(null)
});

export const updateGeodataSchema = Joi.object({
  elevation: Joi.number().allow(null),
  timezone: Joi.string().allow('', null),
  country_code: Joi.string().length(2).allow('', null),
  region_code: Joi.string().allow('', null),
  place_id: Joi.string().allow('', null),
  formatted_address: Joi.string().allow('', null),
  additional_info: Joi.object().allow(null)
}).min(1);

// Comprehensive outlet with related data validation schema
export const createOutletWithRelatedSchema = Joi.object({
  outlet: Joi.object({
    name: Joi.string().required(),
    description: Joi.string().allow('', null),
    outlet_type: Joi.string().required(),
    is_verified: Joi.boolean().default(false),
    verification_date: Joi.date().iso().allow(null),
    verification_by: Joi.string().uuid().allow(null),
    created_by: Joi.string().uuid().allow(null)
  }).required(),
  
  contacts: Joi.array().items(createContactSchema).default([]),
  locations: Joi.array().items(createLocationSchema).default([]),
  operatingHours: Joi.array().items(createOperatingHourSchema).default([]),
  geodata: createGeodataSchema.allow(null),
  productAvailability: Joi.array().items(createProductAvailabilitySchema).default([])
});

export const updateOutletWithRelatedSchema = Joi.object({
  outlet: Joi.object({
    name: Joi.string(),
    description: Joi.string().allow('', null),
    outlet_type: Joi.string(),
    is_verified: Joi.boolean(),
    verification_date: Joi.date().iso().allow(null),
    verification_by: Joi.string().uuid().allow(null)
  }),
  
  contacts: Joi.array().items(Joi.object({
    id: Joi.string().uuid(),
    contact_type: Joi.string().valid('phone', 'email', 'fax', 'website', 'other'),
    value: Joi.string(),
    is_primary: Joi.boolean(),
    notes: Joi.string().allow('', null)
  })),
  
  locations: Joi.array().items(Joi.object({
    id: Joi.string().uuid(),
    address_line1: Joi.string(),
    address_line2: Joi.string().allow('', null),
    city: Joi.string(),
    region: Joi.string().allow('', null),
    country: Joi.string(),
    postal_code: Joi.string().allow('', null),
    latitude: Joi.number().min(-90).max(90).allow(null),
    longitude: Joi.number().min(-180).max(180).allow(null),
    is_primary: Joi.boolean()
  })),
  
  operatingHours: Joi.array().items(Joi.object({
    id: Joi.string().uuid(),
    day_of_week: Joi.number().integer().min(0).max(6),
    open_time: Joi.string().pattern(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).allow(null),
    close_time: Joi.string().pattern(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).allow(null),
    is_closed: Joi.boolean(),
    notes: Joi.string().allow('', null)
  })),
  
  geodata: updateGeodataSchema,
  
  productAvailability: Joi.array().items(Joi.object({
    id: Joi.string().uuid(),
    product_id: Joi.string().uuid(),
    price: Joi.number().min(0).allow(null),
    stock_status: Joi.string().valid('in_stock', 'out_of_stock', 'limited', 'discontinued')
  }))
}).min(1);
