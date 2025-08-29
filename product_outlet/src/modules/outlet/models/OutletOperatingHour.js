// src/modules/outlet/models/OutletOperatingHour.js

import { Model, DataTypes } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';



class OutletOperatingHour extends Model {}

OutletOperatingHour.init(
  {
     id: { type: DataTypes.UUID, primaryKey: true },
    outlet_id: { type: DataTypes.UUID, allowNull: false },
    day_of_week: DataTypes.INTEGER,
    open_time: DataTypes.TIME,
    close_time: DataTypes.TIME,
    is_closed: DataTypes.BOOLEAN,
    notes: DataTypes.TEXT,
  },
  {
    sequelize,
    modelName: 'OutletOperatingHour',
    tableName: 'tbl_outlet_operating_hour',
    timestamps: false,
  }
);



export default OutletOperatingHour;
