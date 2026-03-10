const { DataTypes } = require('sequelize');
const sequelize = require('../sequelize');
const Post = sequelize.define('Post', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  content: {
    type: DataTypes.STRING

  }
}
);

module.exports = Post;