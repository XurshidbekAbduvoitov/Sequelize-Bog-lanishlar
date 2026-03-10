const User = require('./user');
const Profile = require('./profile');
const Post = require('./post');
const Student = require('./student');
const Course = require('./course');

// 1:1 User <-> Profile
User.hasOne(Profile, { foreignKey: 'userId', onDelete: 'CASCADE' });
Profile.belongsTo(User, { foreignKey: 'userId' });

// 1:N User <-> Post
User.hasMany(Post, { foreignKey: 'userId', onDelete: 'CASCADE' });
Post.belongsTo(User, { foreignKey: 'userId' });

// N:M Student <-> Course
Student.belongsToMany(Course, { through: 'StudentCourses' });
Course.belongsToMany(Student, { through: 'StudentCourses' });

module.exports = { User, Profile, Post, Student, Course };