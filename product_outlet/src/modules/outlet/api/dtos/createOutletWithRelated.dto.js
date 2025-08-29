// src/modules/outlet/api/dtos/createOutletWithRelated.dto.js

export class CreateOutletWithRelatedDTO {
  constructor(data) {
    // Main outlet data
    this.outlet = {
      name: data.outlet?.name,
      description: data.outlet?.description,
      outlet_type: data.outlet?.outlet_type,
      is_verified: data.outlet?.is_verified || false,
      verification_date: data.outlet?.verification_date,
      verification_by: data.outlet?.verification_by,
      created_by: data.outlet?.created_by,
    };

    // Related data
    this.contacts = data.contacts || [];
    this.locations = data.locations || [];
    this.operatingHours = data.operatingHours || [];
    this.geodata = data.geodata || null;
    this.productAvailability = data.productAvailability || [];
  }

  validate() {
    const errors = [];

    // Validate main outlet
    if (!this.outlet.name) {
      errors.push('Outlet name is required');
    }

    if (!this.outlet.outlet_type) {
      errors.push('Outlet type is required');
    }

    // Validate contacts
    this.contacts.forEach((contact, index) => {
      if (!contact.contact_type) {
        errors.push(`Contact ${index + 1}: contact_type is required`);
      }
      if (!contact.value) {
        errors.push(`Contact ${index + 1}: value is required`);
      }
    });

    // Validate locations
    this.locations.forEach((location, index) => {
      if (!location.address_line1) {
        errors.push(`Location ${index + 1}: address_line1 is required`);
      }
      if (location.latitude && (location.latitude < -90 || location.latitude > 90)) {
        errors.push(`Location ${index + 1}: latitude must be between -90 and 90`);
      }
      if (location.longitude && (location.longitude < -180 || location.longitude > 180)) {
        errors.push(`Location ${index + 1}: longitude must be between -180 and 180`);
      }
    });

    // Validate operating hours
    this.operatingHours.forEach((oh, index) => {
      if (oh.day_of_week !== undefined && (oh.day_of_week < 0 || oh.day_of_week > 6)) {
        errors.push(`Operating Hour ${index + 1}: day_of_week must be between 0 and 6`);
      }
    });

    // Validate product availability
    this.productAvailability.forEach((pa, index) => {
      if (!pa.product_id) {
        errors.push(`Product Availability ${index + 1}: product_id is required`);
      }
      if (pa.price && pa.price < 0) {
        errors.push(`Product Availability ${index + 1}: price must be non-negative`);
      }
    });

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

export const formatCreateOutletWithRelatedDTO = (data) => {
  const dto = new CreateOutletWithRelatedDTO(data);
  const validation = dto.validate();
  
  if (!validation.isValid) {
    const error = new Error('Validation failed');
    error.details = validation.errors;
    throw error;
  }
  
  return dto;
};
