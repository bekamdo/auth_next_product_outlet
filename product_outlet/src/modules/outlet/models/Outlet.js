// src/modules/outlet/models/Outlet.js
import { Model, DataTypes } from 'sequelize'
import sequelize from '../../../../bootstrap/db.connection.js'

class Outlet extends Model {}

Outlet.init(
  {
      id: { type: DataTypes.UUID, primaryKey: true },
    name: DataTypes.TEXT,
    description: DataTypes.TEXT,
    outlet_type: DataTypes.TEXT,
    is_verified: DataTypes.BOOLEAN,
    verification_date: DataTypes.DATE,
    verification_by: DataTypes.UUID,
    created_by: DataTypes.UUID,
    created_at: DataTypes.DATE,
    updated_at: DataTypes.DATE,
  },
  {
    sequelize,
    modelName: 'Outlet',
    tableName: 'tbl_outlets',
    timestamps: true,
  }
)

export default Outlet
