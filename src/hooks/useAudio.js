import { useState, useEffect } from 'react';

export default function useAudio(url) {
  const [playing, setPlaying] = useState(false);

  const toggle = () => setPlaying(!playing);

  return [playing, toggle];
}
