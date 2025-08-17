// client/src/services/researchService.js
import api from './api';

const getResearch = () => {
    return api.get('/research');
};

const createResearch = (researchData) => {
    return api.post('/research', researchData);
};

const updateResearch = (id, researchData) => {
    return api.put(`/research/${id}`, researchData);
};

const deleteResearch = (id) => {
    return api.delete(`/research/${id}`);
};

export default {
    getResearch,
    createResearch,
    updateResearch,
    deleteResearch
};