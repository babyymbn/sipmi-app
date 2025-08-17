// client/src/services/studentService.js
import api from './api';

const getStudents = () => {
    return api.get('/students');
};

const createStudent = (studentData) => {
    return api.post('/students', studentData);
};

const updateStudent = (id, studentData) => {
    return api.put(`/students/${id}`, studentData);
};

const deleteStudent = (id) => {
    return api.delete(`/students/${id}`);
};

export default {
    getStudents,
    createStudent,
    updateStudent,
    deleteStudent
};