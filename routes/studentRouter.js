const express = require('express');
const { addStudent, allStudent, getStudentById, updateStudentById, deleteStudentById } = require('../controller/studentController');
const router = express.Router()

router.post('/add',addStudent);
router.get('/all',allStudent);
router.get('/:id',getStudentById);
router.post('/:id',updateStudentById);
router.delete('/:id',deleteStudentById);

module.exports = router;