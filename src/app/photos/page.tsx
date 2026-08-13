"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import SubpageChrome from "@/components/SubpageChrome";
import Reveal from "@/components/Reveal";
import { photos, asDriveImage, asDriveImageFallback } from "@/data/media";

export default function PhotosPage() {
  const [photo, setPhoto] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = photo ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [photo]);

  return (
    <SubpageChrome>
      <section className="subpage-hero">
        <Link href="/" className="text-link back-link">← Back to home</Link>
        <div className="section-label">FULL ARCHIVE / STILL FRAMES</div>
        <h1 className="reveal">Every frame<br />has a <em>pulse.</em></h1>
        <p className="subpage-lead reveal">The complete photography archive — every still is its own short story. Click a frame to expand.</p>
      </section>
      <section className="photo-archive-section">
        <div className="photo-masonry">
          {photos.map((url, index) => {
            const image = asDriveImage(url);
            const fallback = asDriveImageFallback(url);
            return (
              <Reveal key={url} delay={(index % 6) * 80} className="photo-tile-wrap">
                <button className="photo-tile" data-num={`0${index + 1}`} onClick={() => setPhoto(image)} aria-label={`View photo ${index + 1}`}>
                  <img src={image} alt={`Portfolio photograph ${index + 1}`} loading="lazy" onError={event => { if (event.currentTarget.src !== fallback) event.currentTarget.src = fallback; }} />
                </button>
              </Reveal>
            );
          })}
        </div>
      </section>
      {photo && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Selected portfolio photograph" onClick={() => setPhoto(null)}>
          <div className="photo-modal" onClick={event => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setPhoto(null)} aria-label="Close photo">×</button>
            <img src={photo} alt="Selected portfolio photograph" onError={event => { const fallback = asDriveImageFallback(photo); if (event.currentTarget.src !== fallback) event.currentTarget.src = fallback; }} />
          </div>
        </div>
      )}
    </SubpageChrome>
  );
}
