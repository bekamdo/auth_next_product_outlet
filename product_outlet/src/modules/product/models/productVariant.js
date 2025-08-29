// src/modules/product/models/product.js

import { Model, DataTypes } from 'sequelize';
import sequelize from "../../../../bootstrap/db.connection.js";

class ProductVariant extends Model {}

ProductVariant.init(
  {
   id: {
         type: DataTypes.UUID,
         primaryKey: true,
       },
    product_id: DataTypes.UUID,
    sku: DataTypes.TEXT,
    name: DataTypes.TEXT,
    price: DataTypes.NUMERIC,
    stock_quantity: DataTypes.INTEGER,
    image_id: DataTypes.UUID,
   
    },
  {
    sequelize,
    modelName: 'ProductVariant',
    tableName: 'tbl_products_variants',
    timestamps: true,
    paranoid: true
  }
);

export default ProductVariant;
