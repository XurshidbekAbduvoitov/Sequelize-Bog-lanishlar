const { DataTypes } = require('sequelize');
const sequelize = require('../sequelize');
const Profile = sequelize.define('Profile', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  bio: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  age: {
    type: DataTypes.STRING

  }
}
);

module.exports = Profile;