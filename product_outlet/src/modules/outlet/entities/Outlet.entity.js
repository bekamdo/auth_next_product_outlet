// src/modules/outlet/entities/Outlet.entity.js

export class OutletEntity {
  constructor({
    id = null,
    name,
    location,
    latitude = null,
    longitude = null,
    type = null,
    region,
    county = null,
    subCounty = null,
    ward = null,
    zone = null,
    createdAt = new Date(),
    updatedAt = new Date()
  }) {
    this.id = id
    this.name = name
    this.location = location // should be a GeoJSON object { type: 'Point', coordinates: [lng, lat] }
    this.latitude = latitude
    this.longitude = longitude
    this.type = type
    this.region = region
    this.county = county
    this.subCounty = subCounty
    this.ward = ward
    this.zone = zone
    this.createdAt = createdAt
    this.updatedAt = updatedAt
  }
}

export function outletEntityToResponse(entity) {
  return {
    id: entity.id,
    name: entity.name,
    location: entity.location,
    latitude: entity.latitude,
    longitude: entity.longitude,
    type: entity.type,
    region: entity.region,
    county: entity.county,
    subCounty: entity.subCounty,
    ward: entity.ward,
    zone: entity.zone,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }
}
