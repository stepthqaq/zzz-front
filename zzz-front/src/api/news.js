import request from './request';

export const getNewsList = (params) => request.get('/news', { params });
export const getNewsDetail = (slug) => request.get(`/news/${slug}`);
