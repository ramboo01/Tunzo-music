import React, { createContext, useState } from 'react';

export const PlaylistContext = createContext(null);

export function PlaylistProvider({ children }) {
  const [playlists, setPlaylists] = useState([]);

  const addPlaylist = (playlist) => {
    setPlaylists((prevPlaylists) => [...prevPlaylists, playlist]);
  };

  const removePlaylist = (id) => {
    setPlaylists((prevPlaylists) => prevPlaylists.filter((p) => p.id !== id));
  };

  return (
    <PlaylistContext.Provider value={{ playlists, addPlaylist, removePlaylist }}>
      {children}
    </PlaylistContext.Provider>
  );
}
