// src/modules/outlet/services/GeocodeService.js

import fetch from 'node-fetch';

const geocodeAddress = async (address) => {
  const apiKey = process.env.GEOCODE_API_KEY;

  if (!apiKey) {
    throw new Error('Missing GEOCODE_API_KEY in environment');
  }

  try {
    console.log('[GeocodeService] Geocoding address:', address);

    const response = await fetch(
      `https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(address)}&key=${apiKey}`,
      { timeout: 5000 }
    );

    const data = await response.json();

    if (!data.results || !data.results.length) {
      throw new Error('No location found');
    }

    const { lat, lng } = data.results[0].geometry;

    console.log('[GeocodeService] Found coordinates:', { lat, lng });
    return { latitude: lat, longitude: lng };
  } catch (err) {
    console.error('[GeocodeService] Geocoding failed:', err.message);
    throw new Error(`Geocoding failed: ${err.message}`);
  }
};

export default {
  geocodeAddress
};
