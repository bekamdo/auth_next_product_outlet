// src/modules/outlet/adapters/csvToOutletEntity.adapter.js

export const mapCsvRowToOutletEntity = (row) => ({
  name: row.name,
  description: row.description || '',
  address: row.address,
  region: row.region,
  latitude: parseFloat(row.latitude),
  longitude: parseFloat(row.longitude),
  certifications: row.certifications
    ? row.certifications.split(',').map((s) => s.trim())
    : [],
  contactEmail: row.contactEmail || null,
  isVerified: row.isVerified === 'true',
});
