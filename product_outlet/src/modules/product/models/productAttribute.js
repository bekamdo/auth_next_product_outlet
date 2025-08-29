// src/modules/product/models/productCategory.js

import { Model, DataTypes } from 'sequelize';
import sequelize from "../../../../bootstrap/db.connection.js";

class ProductAttribute extends Model {}

ProductAttribute.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    name: DataTypes.TEXT,
    description: DataTypes.TEXT,
  },
  {
    sequelize,
    modelName: 'ProductAttribute',
    tableName: 'tbl_product_attributes',
    timestamps: true,
    paranoid: true
  }
);

export default  ProductAttribute;
