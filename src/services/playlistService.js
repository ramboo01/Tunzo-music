import api from './api';

export const playlistService = {
  getUserPlaylists: async () => {
    const response = await api.get('/playlists');
    return response.data;
  },
  getPlaylistById: async (id) => {
    const response = await api.get(`/playlists/${id}`);
    return response.data;
  },
  createPlaylist: async (playlistData) => {
    const response = await api.post('/playlists', playlistData);
    return response.data;
  },
  addSongToPlaylist: async (playlistId, songId) => {
    const response = await api.post(`/playlists/${playlistId}/songs`, { songId });
    return response.data;
  }
};
