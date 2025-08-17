// client/src/services/communityServiceService.js
import api from './api';

const getCommunityService = () => {
    return api.get('/community-service');
};

const createCommunityService = (communityServiceData) => {
    return api.post('/community-service', communityServiceData);
};

const updateCommunityService = (id, communityServiceData) => {
    return api.put(`/community-service/${id}`, communityServiceData);
};

const deleteCommunityService = (id) => {
    return api.delete(`/community-service/${id}`);
};

export default {
    getCommunityService,
    createCommunityService,
    updateCommunityService,
    deleteCommunityService
};