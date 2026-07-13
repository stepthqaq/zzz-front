import request from './request';

export const getCharacters = (params) => request.get('/characters', { params });
export const getCharacter = (slug) => request.get(`/characters/${slug}`);
