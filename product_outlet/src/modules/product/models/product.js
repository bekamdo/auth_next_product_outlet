// src/modules/product/models/product.js

import { Model, DataTypes } from 'sequelize';
import sequelize from "../../../../bootstrap/db.connection.js";

class Product extends Model {}

Product.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    name: DataTypes.TEXT,
    slug: DataTypes.TEXT,
    description: DataTypes.TEXT,
    short_description: DataTypes.TEXT,
    certification_status: DataTypes.TEXT,
    certification_body: DataTypes.TEXT,
    certification_id: DataTypes.TEXT,
    certification_valid_until: DataTypes.DATE,
    is_featured: DataTypes.BOOLEAN,
    created_by: DataTypes.UUID, // FK to users
    created_at: DataTypes.DATE,
    updated_at: DataTypes.DATE,

    },
  {
    sequelize,
    modelName: 'Product',
    tableName: 'tbl_products',
    timestamps: true,
    paranoid: true
  }
);

export default Product;
