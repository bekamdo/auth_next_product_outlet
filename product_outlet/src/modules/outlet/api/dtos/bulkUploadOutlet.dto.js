// src/modules/outlet/api/dtos/bulkUploadOutlet.dto.js

export class BulkUploadOutletDTO {
  constructor({
    name,
    location,
    zone,
    ward,
    county,
    region,
    outlet_type,
    phone_number
  }) {
    this.name = name;
    this.location = location;
    this.zone = zone;
    this.ward = ward;
    this.county = county;
    this.region = region;
    this.outlet_type = outlet_type;
    this.phone_number = phone_number;
  }
}
