const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Role = sequelize.define('Role', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING(20),
    allowNull: false,
    validate: {
      isIn: [['ADMIN', 'CUSTOMER']]
    }
  }
}, {
  tableName: 'roles',
  timestamps: true,
  indexes: [{ name: 'roles_nombre_unique', unique: true, fields: ['nombre'] }]
});

module.exports = Role;
