// src/modules/outlet/models/OutletGeodata.js

import { Model, DataTypes } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

class OutletGeodata extends Model {}

OutletGeodata.init({
    id: { type: DataTypes.UUID, primaryKey: true },
    outlet_id: { type: DataTypes.UUID, allowNull: false },
    elevation: DataTypes.DOUBLE,
    timezone: DataTypes.TEXT,
    country_code: { type: DataTypes.STRING(2) },
    region_code: DataTypes.TEXT,
    place_id: DataTypes.TEXT,
    formatted_address: DataTypes.TEXT,
    additional_info: DataTypes.JSONB
}, {
  sequelize,
  modelName: 'OutletGeodata',
  tableName: 'tbl_outlet_geodata',
  timestamps: true
});

export default OutletGeodata;
