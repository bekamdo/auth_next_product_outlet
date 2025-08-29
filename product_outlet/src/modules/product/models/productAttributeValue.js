// src/modules/product/models/product.js

import { Model, DataTypes } from 'sequelize';
import sequelize from "../../../../bootstrap/db.connection.js";

class ProductAttributeValue extends Model {}

ProductAttributeValue.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    product_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    attribute_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    value: DataTypes.TEXT,
   
    },
  {
    sequelize,
    modelName: 'ProductVariant',
    tableName: 'tbl_product_attribute_values',
    timestamps: true,
    paranoid: true
  }
);

export default ProductAttributeValue;
