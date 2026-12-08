'use client';

import React, { useEffect, useRef } from 'react';
import './InspireVideo.css';

const VIDEOS_COL_1 = [
  '/inspirex_video.mp4',
  '/inspireX_video1.mp4',
];

const VIDEOS_COL_2 = [
  '/inspireX_video2.mp4',
  '/inspireX_video3.mp4',
];

function VideoCard({ src }) {
  return (
    <div className="vid-scroll-card">
      <video
        src={src}
        className="vid-scroll-media"
        loop
        muted
        playsInline
        preload="metadata"
      />
    </div>
  );
}

export default function InspireVideo() {
  const wrapRef = useRef(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const videos = Array.from(el.querySelectorAll('video'));
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const visible = Boolean(entry && entry.isIntersecting);
        el.classList.toggle('is-offscreen', !visible);
        videos.forEach((v) => {
          if (visible) {
            const p = v.play();
            if (p && typeof p.catch === 'function') p.catch(() => {});
          } else {
            v.pause();
          }
        });
      },
      { rootMargin: '250px 0px' }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      videos.forEach((v) => v.pause());
    };
  }, []);

  return (
    <div className="vid-scroll-wrapper is-offscreen" ref={wrapRef}>
      {/* Vertical fade mask container */}
      <div className="vid-scroll-container">
        {/* Column 1 — scrolls up */}
        <div className="vid-scroll-col col-a">
          <div className="vid-scroll-track">
            {VIDEOS_COL_1.map((v, i) => <VideoCard key={`a-${i}`} src={v} />)}
          </div>
          {/* Duplicate for seamless loop */}
          <div className="vid-scroll-track" aria-hidden="true">
            {VIDEOS_COL_1.map((v, i) => <VideoCard key={`a2-${i}`} src={v} />)}
          </div>
        </div>

        {/* Column 2 — scrolls down (reverse) */}
        <div className="vid-scroll-col col-b">
          <div className="vid-scroll-track">
            {VIDEOS_COL_2.map((v, i) => <VideoCard key={`b-${i}`} src={v} />)}
          </div>
          {/* Duplicate for seamless loop */}
          <div className="vid-scroll-track" aria-hidden="true">
            {VIDEOS_COL_2.map((v, i) => <VideoCard key={`b2-${i}`} src={v} />)}
          </div>
        </div>
      </div>

      {/* Overlay text — same style as hero SEASON / 2 */}
      <div className="vid-overlay-text-top">INSPIRE</div>
      <div className="vid-overlay-text-bottom">X</div>
    </div>
  );
}
