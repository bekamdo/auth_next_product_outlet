// src/modules/outlet/models/OutletProductAvailability.js

import { Model, DataTypes } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

// Import related models
import Outlet from './Outlet.js';
import Product from '../../product/models/product.js';

class OutletProducts extends Model {}

OutletProducts.init({
    id: { type: DataTypes.UUID, primaryKey: true },
    outlet_id: { type: DataTypes.UUID, allowNull: false },
    product_id: { type: DataTypes.UUID, allowNull: false },
    price: DataTypes.NUMERIC,
    stock_status: DataTypes.TEXT,
    updated_at: DataTypes.DATE,
 
},
 {
  sequelize,
  modelName: 'OutletProducts',
  tableName: 'tbl_outlet_products',
  timestamps: true,
});

export default OutletProducts;
