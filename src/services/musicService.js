import api from './api';

export const musicService = {
  getBrowse: async () => {
    const response = await api.get('/music/browse');
    return response.data;
  },
  getArtist: async (id) => {
    const response = await api.get(`/music/artist/${id}`);
    return response.data;
  },
  getAlbum: async (id) => {
    const response = await api.get(`/music/album/${id}`);
    return response.data;
  },
  searchMusic: async (query) => {
    const response = await api.get('/music/search', { params: { q: query } });
    return response.data;
  }
};
