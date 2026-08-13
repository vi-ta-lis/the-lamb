"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import SubpageChrome from "@/components/SubpageChrome";
import Reveal from "@/components/Reveal";
import { videos, asDriveEmbed, asDriveImage, asDriveImageFallback, type Video } from "@/data/media";

export default function VideosPage() {
  const [video, setVideo] = useState<Video | null>(null);

  useEffect(() => {
    document.body.style.overflow = video ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [video]);

  return (
    <SubpageChrome>
      <section className="subpage-hero">
        <Link href="/" className="text-link back-link">← Back to home</Link>
        <div className="section-label">FULL ARCHIVE / MOTION</div>
        <h1 className="reveal">Every story<br /><em>in motion.</em></h1>
        <p className="subpage-lead reveal">The complete collection — documentaries, brand films, interviews and music videos. Click any frame to play.</p>
      </section>
      <section className="video-list-section">
        <div className="video-list">
          {videos.map((item, index) => {
            const thumb = asDriveImage(item.drive);
            const fallback = asDriveImageFallback(item.drive);
            return (
              <Reveal key={item.title} delay={index * 70} className="video-row">
                <button className="video-row-inner" onClick={() => setVideo(item)}>
                  <span className="video-index">0{index + 1}</span>
                  <span className="video-thumb"><img src={thumb} alt={`${item.title} thumbnail`} loading="lazy" onError={event => { if (event.currentTarget.src !== fallback) event.currentTarget.src = fallback; }} /></span>
                  <span className="video-meta">
                    <span className="video-type">{item.type}</span>
                    <span className="video-title">{item.title}</span>
                  </span>
                  <span className="play-badge">▶</span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </section>
      {video && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={`${video.title} video`} onClick={() => setVideo(null)}>
          <div className="media-modal" onClick={event => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setVideo(null)} aria-label="Close video">×</button>
            <iframe src={asDriveEmbed(video.drive)} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen title={video.title} loading="eager" />
          </div>
        </div>
      )}
    </SubpageChrome>
  );
}
