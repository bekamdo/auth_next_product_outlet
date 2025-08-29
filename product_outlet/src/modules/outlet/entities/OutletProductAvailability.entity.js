// src/modules/outlet/entities/OutletProductAvailability.entity.js

export class OutletProductAvailabilityEntity {
  constructor({ id = null, outletId, productId, price, currency, availability, createdAt = new Date(), updatedAt = new Date() }) {
    this.id = id;
    this.outletId = outletId;
    this.productId = productId;
    this.price = price;
    this.currency = currency;
    this.availability = availability;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
