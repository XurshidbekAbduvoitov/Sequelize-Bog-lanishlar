const { DataTypes } = require('sequelize');
const sequelize = require('../sequelize');
const Student = sequelize.define('Student', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  fullname: {
    type: DataTypes.STRING,
    allowNull: false
  },
});

module.exports = Student;