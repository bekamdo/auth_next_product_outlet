// src/modules/product/entities/ProductEntity.js

export default class ProductEntity {
  constructor({
    id,
    name,
    description,
    shortDescription,
    certificationStatus,
    certificationBody,
    certificationId,
    certificationValidUntil,
    isFeatured,
    categoryId,
    deletedAt,
    createdAt,
    updatedAt
  }) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.shortDescription = shortDescription;
    this.certificationStatus = certificationStatus;
    this.certificationBody = certificationBody;
    this.certificationId = certificationId;
    this.certificationValidUntil = certificationValidUntil;
    this.categoryId = categoryId;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
