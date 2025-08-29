// src/modules/outlet/api/dtos/createOutlet.dto.js

export class CreateOutletDTO {
  constructor({
    name,
    location,
    zone,
    ward,
    county,
    region,
    outlet_type,
    phone_number,
    latitude,
    longitude
  }) {
    this.name = name;
    this.location = location;
    this.zone = zone;
    this.ward = ward;
    this.county = county;
    this.region = region;
    this.outlet_type = outlet_type;
    this.phone_number = phone_number;
    this.latitude = latitude;
    this.longitude = longitude;
  }
}
