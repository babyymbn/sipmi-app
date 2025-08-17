// client/src/services/educationService.js
import api from './api';

const getEducation = () => {
    return api.get('/education');
};

const createEducation = (educationData) => {
    return api.post('/education', educationData);
};

const updateEducation = (id, educationData) => {
    return api.put(`/education/${id}`, educationData);
};

const deleteEducation = (id) => {
    return api.delete(`/education/${id}`);
};

export default {
    getEducation,
    createEducation,
    updateEducation,
    deleteEducation
};