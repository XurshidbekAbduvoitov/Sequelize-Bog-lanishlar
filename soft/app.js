const express = require('express');
require('dotenv').config();
const user = require('./boglanishlar/routes/userRouter');
const student = require('./boglanishlar/routes/studentRouter');
const post = require('./boglanishlar/routes/postRouter');
const course = require('./boglanishlar/routes/courseRouter');

const app = express();
app.use(express.json());
app.use('/user', user);
app.use('/student', student);
app.use('/post', post);
app.use('/course', course);

const sequelize = require('./boglanishlar/sequelize');

sequelize.sync().then(() => {
  console.log('Database connected ');
})
.catch((error) => {
  console.error(error.message);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});