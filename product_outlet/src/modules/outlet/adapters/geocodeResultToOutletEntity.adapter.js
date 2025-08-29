// src/modules/outlet/adapters/geocodeResultToOutletEntity.adapter.js

export default function geocodeResultToOutletEntity(geocodeData) {
  if (!geocodeData || !geocodeData.results || geocodeData.results.length === 0) {
    throw new Error('Invalid geocode data')
  }

  const { formatted_address, geometry } = geocodeData.results[0]

  return {
    address: formatted_address,
    latitude: geometry.location.lat,
    longitude: geometry.location.lng
  }
}
