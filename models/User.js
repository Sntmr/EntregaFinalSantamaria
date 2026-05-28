import { DataTypes } from 'sequelize';
import { sequelize } from '../database/db.js';

export const User = sequelize.define('User', {
  first_name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  last_name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false
  },
  age: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  },
  cart: {
    type: DataTypes.INTEGER, // referencia a tabla Carts
    allowNull: true
  },
  role: {
    type: DataTypes.STRING,
    defaultValue: 'user'
  }
});
