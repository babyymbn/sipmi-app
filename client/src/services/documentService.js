// client/src/services/documentService.js
import api from './api';

const uploadDocument = (formData) => {
    return api.post('/documents/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
};

const getDocuments = (params = {}) => {
    return api.get('/documents', { params });
};

const getDocumentById = (id) => {
    return api.get(`/documents/${id}`);
};

const deleteDocument = (id) => {
    return api.delete(`/documents/${id}`);
};

const downloadDocument = (id) => {
    return api.get(`/documents/download/${id}`, { responseType: 'blob' });
};

export default {
    uploadDocument,
    getDocuments,
    getDocumentById,
    deleteDocument,
    downloadDocument,
};