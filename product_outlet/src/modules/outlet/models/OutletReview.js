// src/modules/outlet/models/OutletProductAvailability.js

import { Model, DataTypes } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

// Import related models
import Outlet from './Outlet.js';
import Product from '../../product/models/product.js';

class OutletReview extends Model {}

OutletReview.init({
   id: { type: DataTypes.UUID, primaryKey: true },
    outlet_id: { type: DataTypes.UUID, allowNull: false },
    user_id: { type: DataTypes.UUID, allowNull: false },
    rating: DataTypes.INTEGER,
    title: DataTypes.TEXT,
    comment: DataTypes.TEXT,
    status: DataTypes.TEXT,
    created_at: DataTypes.DATE,
 
},
 {
  sequelize,
  modelName: 'OutletReview',
  tableName: 'tbl_outlet_review',
  timestamps: true,
});

export default OutletReview;
