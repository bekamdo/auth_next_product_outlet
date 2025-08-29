// src/modules/product/models/productCategory.js

import { Model, DataTypes } from 'sequelize';
import sequelize from "../../../../bootstrap/db.connection.js";

class ProductCategory extends Model {}

ProductCategory.init(
  {
     id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    name: DataTypes.TEXT,
    slug: DataTypes.TEXT,
    description: DataTypes.TEXT,
    parent_id: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    image_id: {
      type: DataTypes.UUID,
      allowNull: true,
    },

  },
  {
    sequelize,
    modelName: 'ProductCategory',
    tableName: 'tbl_product_categories',
    timestamps: true,
    paranoid: true
  }
);

export default ProductCategory;
