// src/modules/outlet/api/dtos/getOutletQuery.dto.js

/*
If you have filters or query parameters (e.g., for getOutletsInBounds)
*/

export class GetOutletQueryDTO {
  constructor({ bounds, zone, county, search }) {
    this.bounds = bounds;
    this.zone = zone;
    this.county = county;
    this.search = search;
  }
}
