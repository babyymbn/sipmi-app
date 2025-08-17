// client/src/services/sdmService.js
import api from './api';

const getSdm = () => {
    return api.get('/sdm');
};

const createSdm = (sdmData) => {
    return api.post('/sdm', sdmData);
};

const updateSdm = (id, sdmData) => {
    return api.put(`/sdm/${id}`, sdmData);
};

const deleteSdm = (id) => {
    return api.delete(`/sdm/${id}`);
};

export default {
    getSdm,
    createSdm,
    updateSdm,
    deleteSdm
};