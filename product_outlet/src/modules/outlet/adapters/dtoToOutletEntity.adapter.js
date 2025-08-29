// src/modules/outlet/adapters/dtoToOutletEntity.adapter.js
import { fn } from 'sequelize';

export const dtoToOutletEntity = (dto) => {
  const outletEntity = {
    name: dto.name,
    description: dto.description,
    address: dto.address,
    region: dto.region,
    certifications: Array.isArray(dto.certifications)
      ? dto.certifications
      : [],
    contactEmail: dto.contactEmail || null,
    isVerified: dto.isVerified ?? false,
    status: dto.status ?? 'active'
  };

  // Only set location if it's provided in the request
  if (dto.location?.coordinates) {
    const [longitude, latitude] = dto.location.coordinates;
    outletEntity.location = {
      type: 'Point',
      coordinates: [longitude, latitude],
    };
  }

  return outletEntity;
};

