// src/modules/outlet/api/v1/controllers/geocodeController.js

import GeocodeService from '../../../services/GeocodeService.js';

const { geocodeAddress: geocodeAddressService } = GeocodeService;

export const geocodeAddress = async (req, res) => {
  try {
    console.log('[Geocode] Request body:', req.body);

    const { address } = req.body;

    if (!address) {
      console.warn('[Geocode] Missing address');
      return res.status(400).json({ success: false, message: 'Address is required' });
    }

    const coordinates = await geocodeAddressService(address);

    console.log('[Geocode] Coordinates:', coordinates);
    res.json({ success: true, coordinates });
  } catch (err) {
    console.error('[Geocode] Error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};
