// client/src/services/financeService.js
import api from './api';

const getFinance = () => {
    return api.get('/finance');
};

const createFinance = (financeData) => {
    return api.post('/finance', financeData);
};

const updateFinance = (id, financeData) => {
    return api.put(`/finance/${id}`, financeData);
};

const deleteFinance = (id) => {
    return api.delete(`/finance/${id}`);
};

export default {
    getFinance,
    createFinance,
    updateFinance,
    deleteFinance
};