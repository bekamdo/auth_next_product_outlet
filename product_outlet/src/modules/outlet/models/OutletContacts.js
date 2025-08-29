// src/modules/outlet/models/Outlet.js
import { Model, DataTypes } from 'sequelize'
import sequelize from '../../../../bootstrap/db.connection.js'

class OutletContacts extends Model {}

OutletContacts.init(
  {
    id: { type: DataTypes.UUID, primaryKey: true },
    outlet_id: { type: DataTypes.UUID, allowNull: false },
    contact_type: DataTypes.TEXT,
    value: DataTypes.TEXT,
    is_primary: DataTypes.BOOLEAN,
    notes: DataTypes.TEXT,
  },
  {
    sequelize,
    modelName: 'OutletContacts',
    tableName: 'tbl_outlets_contacts',
    timestamps: true,
  }
)

export default OutletContacts;
