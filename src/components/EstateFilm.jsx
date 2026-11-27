import React, { useEffect, useRef } from 'react';
import { film, images } from '../data/mediaAssets';

export default function EstateFilm() {
  const ref = useRef(null);
  useEffect(() => {
    const video = ref.current;
    let active = true;
    let player;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (video.canPlayType('application/vnd.apple.mpegurl')) video.src = film;
    else import('hls.js').then(({ default: Hls }) => {
      if (active && Hls.isSupported()) {
        player = new Hls();
        player.loadSource(film);
        player.attachMedia(video);
      }
    }).catch(() => {});
    return () => { active = false; player?.destroy(); };
  }, []);
  return <video ref={ref} muted autoPlay loop playsInline poster={images.hero1} aria-hidden="true" />;
}