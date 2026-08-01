const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Pdf = sequelize.define('Pdf', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  filename: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  category: {
    type: DataTypes.STRING,
    defaultValue: 'Uncategorized',
  },
  upload_date: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  size: {
    type: DataTypes.INTEGER,
    allowNull: false, // File size in bytes
  },
}, {
  tableName: 'pdfs',
  timestamps: true,
});

module.exports = Pdf;
