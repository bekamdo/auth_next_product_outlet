// src/modules/product/models/productCategory.js

import { Model, DataTypes } from 'sequelize';
import sequelize from "../../../../bootstrap/db.connection.js";

class ProductCategoryAssignment extends Model {}

ProductCategoryAssignment.init(
  {
    product_id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    category_id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
  },
  {
    sequelize,
    modelName: 'ProductCategoryAssignment',
    tableName: 'tbl_product_categories_assignments',
    timestamps: true,
    paranoid: true
  }
);

export default ProductCategoryAssignment;
