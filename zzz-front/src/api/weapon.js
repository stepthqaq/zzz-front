import request from './request';

export const getWeapons = (params) => request.get('/weapons', { params });
export const getWeapon = (slug) => request.get(`/weapons/${slug}`);
