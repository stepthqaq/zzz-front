import request from './request';

export const submitMessage = (data) => request.post('/messages', data);
export const getMessages = (params) => request.get('/messages', { params });
