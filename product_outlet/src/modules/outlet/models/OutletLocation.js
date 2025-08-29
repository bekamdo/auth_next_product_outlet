// src/modules/outlet/models/Outlet.js
import { Model, DataTypes } from 'sequelize'
import sequelize from '../../../../bootstrap/db.connection.js'

class OutletLocation extends Model {}

OutletLocation.init(
  {
     id: { type: DataTypes.UUID, primaryKey: true },
    outlet_id: { type: DataTypes.UUID, allowNull: false },
    address_line1: DataTypes.TEXT,
    address_line2: DataTypes.TEXT,
    city: DataTypes.TEXT,
    region: DataTypes.TEXT,
    country: DataTypes.TEXT,
    postal_code: DataTypes.TEXT,
    latitude: DataTypes.DOUBLE,
    longitude: DataTypes.DOUBLE,
    is_primary: DataTypes.BOOLEAN,
  },
  {
    sequelize,
    modelName: 'OutletLocation',
    tableName: 'tbl_outlets_location',
    timestamps: true,
  }
)

export default OutletLocation
