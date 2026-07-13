import request from './request';

export const getFactions = () => request.get('/factions');
export const getFaction = (slug) => request.get(`/factions/${slug}`);
