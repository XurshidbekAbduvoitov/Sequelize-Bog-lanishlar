const { Student } = require('../models/relations');

const createStudent = async (req, res) => {
    try {
        const student = await Student.create(req.body);
        res.status(201).json(student);
    } catch (err) {
        res.status(500).json(err.message);
    }
};

const getAllStudents = async (req, res) => {
    try {
        const students = await Student.findAll();
        res.status(200).json(students);
    } catch (err) {
        res.status(500).json(err.message);
    }
};

const getStudentById = async (req, res) => {
    try {
        const student = await Student.findByPk(req.params.id);
        if (!student) return res.status(404).json({ message: 'Student not found' });
        res.status(200).json(student);
    } catch (err) {
        res.status(500).json(err.message);
    }
};

const updateStudent = async (req, res) => {
    try {
        const student = await Student.findByPk(req.params.id);
        if (!student) return res.status(404).json({ message: 'Student not found' });
        await student.update(req.body);
        res.status(200).json(student);
    } catch (err) {
        res.status(500).json(err.message);
    }
};

const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByPk(req.params.id);
        if (!student) return res.status(404).json({ message: 'Student not found' });
        await student.destroy();
        res.status(200).json({ message: 'Student deleted' });
    } catch (err) {
        res.status(500).json(err.message);
    }
};

module.exports = { createStudent, getAllStudents, getStudentById, updateStudent, deleteStudent };