'use client';

import React from 'react';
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
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      />
    </div>
  );
}

export default function InspireVideo() {
  return (
    <div className="vid-scroll-wrapper">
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
