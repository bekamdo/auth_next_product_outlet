// src/modules/product/entities/ProductCategoryEntity.js

export default class ProductCategoryEntity {
  constructor({ id, name, createdAt, updatedAt }) {
    this.id = id;
    this.name = name;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
