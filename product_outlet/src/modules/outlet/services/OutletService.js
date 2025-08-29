import OutletRepository from '../repositories/outlet.repository.js';
import { dtoToOutletEntity } from '../adapters/dtoToOutletEntity.adapter.js';
import { outletEntityToResponse } from '../entities/Outlet.entity.js';
import { v4 as uuidv4 } from 'uuid';

class OutletService {
  static async getAllOutlets(paginationDTO) {
    const { page, limit } = paginationDTO;
    const offset = (page - 1) * limit;

    console.log('[OutletService] Fetching outlets with pagination:', { page, limit });

    const { rows, count } = await OutletRepository.findPaginated({ offset, limit });

    return {
      data: rows.map(outletEntityToResponse),
      pagination: {
        total: count,
        page,
        limit,
        totalPages: Math.ceil(count / limit)
      }
    };
  }

  static async getOutletById(id) {
    console.log('[OutletService] Getting outlet by ID:', id);
    const outlet = await OutletRepository.findById(id);

    if (!outlet) {
      console.warn('[OutletService] Outlet not found for ID:', id);
      const error = new Error('Outlet not found');
      error.status = 404;
      throw error;
    }

    return outletEntityToResponse(outlet);
  }

  static async createOutlet(dto) {
    console.log('[OutletService] Creating outlet with DTO:', dto);
    const entity = dtoToOutletEntity(dto);
    const createdOutlet = await OutletRepository.create(entity);
    console.log('[OutletService] Created outlet:', createdOutlet?.id);
    return outletEntityToResponse(createdOutlet);
  }

  static async updateOutlet(id, dto) {
    console.log('[OutletService] Updating outlet ID:', id, 'with DTO:', dto);
    const existing = await OutletRepository.findById(id);

    if (!existing) {
      console.warn('[OutletService] Outlet not found for update ID:', id);
      const error = new Error('Outlet not found');
      error.status = 404;
      throw error;
    }

    // Convert update DTO to entity
    const entity = dtoToOutletEntity(dto);

    // If location is not provided in update, preserve existing location
    if (!entity.location) {
      entity.location = existing.location;
    }

    const updatedOutlet = await OutletRepository.update(id, entity);
    return outletEntityToResponse(updatedOutlet);
  }

  static async deleteOutlet(id) {
    console.log('[OutletService] Deleting outlet ID:', id);
    const outlet = await OutletRepository.findById(id);

    if (!outlet) {
      console.warn('[OutletService] Outlet not found for delete ID:', id);
      const error = new Error('Outlet not found');
      error.status = 404;
      throw error;
    }

    await OutletRepository.delete(id);
    return { message: 'Outlet deleted successfully' };
  }

  static async findNearby(lat, lng, radiusInKm = 5, filters = {}) {
    console.log('[OutletService] Finding nearby outlets at:', { lat, lng, radiusInKm, filters });
    const nearbyOutlets = await OutletRepository.findNearby(lat, lng, radiusInKm, filters);
    return nearbyOutlets.map(outletEntityToResponse);
  }

  static async findWithinBounds(swLat, swLng, neLat, neLng) {
    console.log('[OutletService] Finding outlets within bounds:', {
      swLat, swLng, neLat, neLng
    });

    const outlets = await OutletRepository.findWithinBounds(swLat, swLng, neLat, neLng);
    return outlets.map(outletEntityToResponse);
  }

  static async getClustersInBounds(swLat, swLng, neLat, neLng, tileSize = 0.05) {
    console.log('[OutletService] Clustering within bounds:', {
      swLat, swLng, neLat, neLng, tileSize
    });

    const rawOutlets = await OutletRepository.findOutletIdsInBounds(swLat, swLng, neLat, neLng);

    const clusters = {};

    for (const outlet of rawOutlets) {
      const lat = parseFloat(outlet.latitude);
      const lng = parseFloat(outlet.longitude);
      const tileX = Math.floor(lng / tileSize);
      const tileY = Math.floor(lat / tileSize);
      const tileKey = `${tileX}_${tileY}`;

      if (!clusters[tileKey]) {
        clusters[tileKey] = {
          tileKey,
          outletIds: [],
          centerSum: { lat: 0, lng: 0 },
          count: 0
        };
      }

      clusters[tileKey].outletIds.push(outlet.id);
      clusters[tileKey].centerSum.lat += lat;
      clusters[tileKey].centerSum.lng += lng;
      clusters[tileKey].count += 1;
    }

    const result = Object.values(clusters).map(cluster => ({
      tileKey: cluster.tileKey,
      count: cluster.count,
      outletIds: cluster.outletIds,
      center: {
        lat: cluster.centerSum.lat / cluster.count,
        lng: cluster.centerSum.lng / cluster.count
      }
    }));

    console.log('[OutletService] Cluster count:', result.length);
    return result;
  }

  // =============================================
  // COMPREHENSIVE CRUD WITH RELATED MODELS
  // =============================================

  static async createOutletWithRelated(data) {
    console.log('[OutletService] Creating outlet with related data:', data);
    
    // Generate UUIDs for all entities
    const outletData = {
      outlet: {
        id: uuidv4(),
        ...data.outlet
      }
    };

    if (data.contacts) {
      outletData.contacts = data.contacts.map(contact => ({
        id: uuidv4(),
        ...contact
      }));
    }

    if (data.locations) {
      outletData.locations = data.locations.map(location => ({
        id: uuidv4(),
        ...location
      }));
    }

    if (data.operatingHours) {
      outletData.operatingHours = data.operatingHours.map(oh => ({
        id: uuidv4(),
        ...oh
      }));
    }

    if (data.geodata) {
      outletData.geodata = {
        id: uuidv4(),
        ...data.geodata
      };
    }

    if (data.productAvailability) {
      outletData.productAvailability = data.productAvailability.map(pa => ({
        id: uuidv4(),
        ...pa
      }));
    }

    const createdOutlet = await OutletRepository.createWithRelated(outletData);
    console.log('[OutletService] Created outlet with related data:', createdOutlet?.id);
    return this.formatOutletWithRelated(createdOutlet);
  }

  static async getOutletWithAllRelated(id) {
    console.log('[OutletService] Getting outlet with all related data by ID:', id);
    const outlet = await OutletRepository.findByIdWithAllRelated(id);

    if (!outlet) {
      console.warn('[OutletService] Outlet not found for ID:', id);
      const error = new Error('Outlet not found');
      error.status = 404;
      throw error;
    }

    return this.formatOutletWithRelated(outlet);
  }

  static async updateOutletWithRelated(id, data) {
    console.log('[OutletService] Updating outlet with related data ID:', id);
    const existing = await OutletRepository.findById(id);

    if (!existing) {
      console.warn('[OutletService] Outlet not found for update ID:', id);
      const error = new Error('Outlet not found');
      error.status = 404;
      throw error;
    }

    // Generate UUIDs for new entities
    const updateData = { ...data };

    if (updateData.contacts) {
      updateData.contacts = updateData.contacts.map(contact => ({
        id: contact.id || uuidv4(),
        ...contact
      }));
    }

    if (updateData.locations) {
      updateData.locations = updateData.locations.map(location => ({
        id: location.id || uuidv4(),
        ...location
      }));
    }

    if (updateData.operatingHours) {
      updateData.operatingHours = updateData.operatingHours.map(oh => ({
        id: oh.id || uuidv4(),
        ...oh
      }));
    }

    if (updateData.geodata) {
      updateData.geodata = {
        id: updateData.geodata.id || uuidv4(),
        ...updateData.geodata
      };
    }

    if (updateData.productAvailability) {
      updateData.productAvailability = updateData.productAvailability.map(pa => ({
        id: pa.id || uuidv4(),
        ...pa
      }));
    }

    const updatedOutlet = await OutletRepository.updateWithRelated(id, updateData);
    return this.formatOutletWithRelated(updatedOutlet);
  }

  static async getAllOutletsWithRelated(paginationDTO, includeReviews = true) {
    const { page, limit } = paginationDTO;
    const offset = (page - 1) * limit;

    console.log('[OutletService] Fetching outlets with all related data:', { page, limit, includeReviews });

    const { rows, count } = await OutletRepository.findAllWithRelated({
      offset,
      limit,
      includeReviews
    });

    return {
      data: rows.map(outlet => this.formatOutletWithRelated(outlet)),
      pagination: {
        total: count,
        page,
        limit,
        totalPages: Math.ceil(count / limit)
      }
    };
  }

  // =============================================
  // INDIVIDUAL RELATED MODEL CRUD OPERATIONS
  // =============================================

  // Contact management
  static async addOutletContact(outletId, contactData) {
    console.log('[OutletService] Adding contact to outlet:', outletId);
    const contact = await OutletRepository.addContact(outletId, {
      id: uuidv4(),
      ...contactData
    });
    return contact;
  }

  static async updateOutletContact(contactId, contactData) {
    console.log('[OutletService] Updating contact:', contactId);
    return await OutletRepository.updateContact(contactId, contactData);
  }

  static async deleteOutletContact(contactId) {
    console.log('[OutletService] Deleting contact:', contactId);
    return await OutletRepository.deleteContact(contactId);
  }

  // Location management
  static async addOutletLocation(outletId, locationData) {
    console.log('[OutletService] Adding location to outlet:', outletId);
    const location = await OutletRepository.addLocation(outletId, {
      id: uuidv4(),
      ...locationData
    });
    return location;
  }

  static async updateOutletLocation(locationId, locationData) {
    console.log('[OutletService] Updating location:', locationId);
    return await OutletRepository.updateLocation(locationId, locationData);
  }

  static async deleteOutletLocation(locationId) {
    console.log('[OutletService] Deleting location:', locationId);
    return await OutletRepository.deleteLocation(locationId);
  }

  // Operating hours management
  static async addOutletOperatingHour(outletId, operatingHourData) {
    console.log('[OutletService] Adding operating hour to outlet:', outletId);
    const operatingHour = await OutletRepository.addOperatingHour(outletId, {
      id: uuidv4(),
      ...operatingHourData
    });
    return operatingHour;
  }

  static async updateOutletOperatingHour(operatingHourId, operatingHourData) {
    console.log('[OutletService] Updating operating hour:', operatingHourId);
    return await OutletRepository.updateOperatingHour(operatingHourId, operatingHourData);
  }

  static async deleteOutletOperatingHour(operatingHourId) {
    console.log('[OutletService] Deleting operating hour:', operatingHourId);
    return await OutletRepository.deleteOperatingHour(operatingHourId);
  }

  // Product availability management
  static async addOutletProductAvailability(outletId, productAvailabilityData) {
    console.log('[OutletService] Adding product availability to outlet:', outletId);
    const productAvailability = await OutletRepository.addProductAvailability(outletId, {
      id: uuidv4(),
      ...productAvailabilityData
    });
    return productAvailability;
  }

  static async updateOutletProductAvailability(productAvailabilityId, productAvailabilityData) {
    console.log('[OutletService] Updating product availability:', productAvailabilityId);
    return await OutletRepository.updateProductAvailability(productAvailabilityId, productAvailabilityData);
  }

  static async deleteOutletProductAvailability(productAvailabilityId) {
    console.log('[OutletService] Deleting product availability:', productAvailabilityId);
    return await OutletRepository.deleteProductAvailability(productAvailabilityId);
  }

  // Review management
  static async addOutletReview(outletId, reviewData) {
    console.log('[OutletService] Adding review to outlet:', outletId);
    const review = await OutletRepository.addReview(outletId, {
      id: uuidv4(),
      ...reviewData
    });
    return review;
  }

  static async updateOutletReview(reviewId, reviewData) {
    console.log('[OutletService] Updating review:', reviewId);
    return await OutletRepository.updateReview(reviewId, reviewData);
  }

  static async deleteOutletReview(reviewId) {
    console.log('[OutletService] Deleting review:', reviewId);
    return await OutletRepository.deleteReview(reviewId);
  }

  // Geodata management
  static async addOutletGeodata(outletId, geodataData) {
    console.log('[OutletService] Adding geodata to outlet:', outletId);
    const geodata = await OutletRepository.addGeodata(outletId, {
      id: uuidv4(),
      ...geodataData
    });
    return geodata;
  }

  static async updateOutletGeodata(geodataId, geodataData) {
    console.log('[OutletService] Updating geodata:', geodataId);
    return await OutletRepository.updateGeodata(geodataId, geodataData);
  }

  static async deleteOutletGeodata(geodataId) {
    console.log('[OutletService] Deleting geodata:', geodataId);
    return await OutletRepository.deleteGeodata(geodataId);
  }

  // =============================================
  // UTILITY METHODS
  // =============================================

  static formatOutletWithRelated(outlet) {
    if (!outlet) return null;

    return {
      id: outlet.id,
      name: outlet.name,
      description: outlet.description,
      outlet_type: outlet.outlet_type,
      is_verified: outlet.is_verified,
      verification_date: outlet.verification_date,
      verification_by: outlet.verification_by,
      created_by: outlet.created_by,
      created_at: outlet.created_at,
      updated_at: outlet.updated_at,
      contacts: outlet.contacts || [],
      locations: outlet.locations || [],
      operatingHours: outlet.operatingHours || [],
      geodata: outlet.geodata || null,
      reviews: outlet.reviews || [],
      productAvailability: outlet.productAvailability || []
    };
  }
}

export default OutletService;
