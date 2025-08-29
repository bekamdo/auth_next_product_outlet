// src/modules/outlet/adapters/outletEntityToResponse.adapter.js

export const OutletEntityToResponse = (entity) => ({
  id: entity.id,
  name: entity.name,
  description: entity.description,
  address: entity.address,
  region: entity.region,
  coordinates: {
    latitude: entity.latitude,
    longitude: entity.longitude,
  },
  certifications: entity.certifications,
  contactEmail: entity.contactEmail,
  isVerified: entity.isVerified,
  createdAt: entity.createdAt,
  updatedAt: entity.updatedAt,
});
