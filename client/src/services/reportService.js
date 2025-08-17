// client/src/services/reportService.js
import api from './api';

const getTridharmaReport = () => {
    return api.get('/reports/tridharma');
};

export default {
    getTridharmaReport,
};