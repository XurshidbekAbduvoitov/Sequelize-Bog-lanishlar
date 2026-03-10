const { Course } = require('../models/relations');

const createCourse = async (req, res) => {
    try {
        const course = await Course.create(req.body);
        res.status(201).json(course);
    } catch (err) {
        res.status(500).json(err.message);
    }
};

const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.findAll();
        res.status(200).json(courses);
    } catch (err) {
        res.status(500).json(err.message);
    }
};

const getCourseById = async (req, res) => {
    try {
        const course = await Course.findByPk(req.params.id);
        if (!course) return res.status(404).json({ message: 'Course not found' });
        res.status(200).json(course);
    } catch (err) {
        res.status(500).json(err.message);
    }
};

const updateCourse = async (req, res) => {
    try {
        const course = await Course.findByPk(req.params.id);
        if (!course) return res.status(404).json({ message: 'Course not found' });
        await course.update(req.body);
        res.status(200).json(course);
    } catch (err) {
        res.status(500).json(err.message);
    }
};

const deleteCourse = async (req, res) => {
    try {
        const course = await Course.findByPk(req.params.id);
        if (!course) return res.status(404).json({ message: 'Course not found' });
        await course.destroy();
        res.status(200).json({ message: 'Course deleted' });
    } catch (err) {
        res.status(500).json(err.message);
    }
};

module.exports = { createCourse, getAllCourses, getCourseById, updateCourse, deleteCourse };