"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { homeVideos, homePhotos, asDriveEmbed, asDriveImage, asDriveImageFallback, type Video } from "@/data/media";

const filmServices = [
  { title: "Documentary Films", text: "Character-driven films that explore people, places, ideas and experiences through thoughtful visual storytelling.", price: "Projects from ₦200,000" },
  { title: "Brand & Corporate Films", text: "Cinematic films designed to communicate your brand's identity, story and purpose.", price: "Projects from ₦300,000" },
  { title: "Interviews & Conversations", text: "Professionally produced interviews and conversations with a focus on cinematic visuals, strong sound and authentic storytelling.", price: "Projects from ₦100,000" },
  { title: "Event Films", text: "Cinematic coverage that captures the atmosphere, people and moments that make your event memorable.", price: "Projects from ₦100,000" },
  { title: "Music Videos", text: "Concept-driven visual productions developed around an artist's music, identity and creative direction.", price: "Projects from ₦200,000" },
  { title: "Post-Production", text: "Professional video editing, colour correction, colour grading, sound design, subtitles and visual finishing.", price: "Projects from ₦50,000" },
];

const editingServices = [
  { title: "Long-Form Video", text: "Engaging, story-driven edits for YouTube, interviews, podcasts, documentaries and digital content.", price: "Projects from ₦50,000" },
  { title: "Short-Form Video", text: "High-retention vertical content designed for YouTube Shorts, Instagram Reels and TikTok.", price: "Projects from ₦15,000" },
  { title: "Monthly Content Packages", text: "Need consistent content every month? Tailored monthly editing packages for creators, brands and organisations.", price: "Price ranging from ₦200,000" },
];

export default function Home() {
  const [activeProject, setActiveProject] = useState(0);
  const [activePhoto, setActivePhoto] = useState(3);
  const [video, setVideo] = useState<Video | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dragStart, setDragStart] = useState<number | null>(null);
  const [glow, setGlow] = useState({ x: -500, y: -500 });
  const move = (amount: number) => setActiveProject(current => (current + amount + homeVideos.length) % homeVideos.length);
  const openVideo = (item: Video) => {
    setVideo(item);
  };

  useEffect(() => {
    document.body.style.overflow = video || photo || menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [video, photo, menuOpen]);

  return <>
    <div className="noise" /><div className="cursor-glow" style={{ left: glow.x, top: glow.y }} />
    <header className="site-header">
      <a className="brand" href="#top">THE LAMB</a>
      <nav className="nav">
        <a href="#about">About</a>
        <a href="#work">Selected work</a>
        <a href="#gallery">Frames</a>
        <a href="#services">Services</a>
      </nav>
      <a className="nav-link" href="mailto:scnthelamb@gmail.com">Let&apos;s talk <span>↗</span></a>
      <button className="menu-button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? "✕" : "☰"}</button>
    </header>
    {menuOpen && <div className="mobile-menu-backdrop" onClick={() => setMenuOpen(false)} aria-hidden="true" />}
    <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
      <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
      <a href="#work" onClick={() => setMenuOpen(false)}>Selected work</a>
      <a href="#gallery" onClick={() => setMenuOpen(false)}>Frames</a>
      <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
      <a href="mailto:scnthelamb@gmail.com" onClick={() => setMenuOpen(false)}>Let&apos;s talk ↗</a>
    </div>
    <main id="top" onPointerMove={event => setGlow({ x: event.clientX, y: event.clientY })}>
      <section className="hero"><div className="hero-copy reveal"><p className="eyebrow"><span /> Lagos / Everywhere</p><h1>THE LAMB<br /><em>sees the</em> <strong>unseen.</strong></h1><p className="hero-text">A filmmaker, editor and photographer creating images with pulse, texture and a little bit of danger.</p><div className="hero-actions"><a className="button primary" href="#work">Explore the work <span>↓</span></a><a className="text-link" href="#about">More about me <span>↘</span></a></div></div><div className="hero-visual reveal"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-image"><img src="https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=85" alt="Film production scene" /></div><div className="hero-stamp"><span>EST.</span><b>20<br />25</b><span>FILM / PHOTO</span></div><p className="vertical-label">DIRECTED WITH INTENT</p><div className="frame-counter"><span>01</span><i /><span>04</span></div></div><div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line" /><span>© 2026 THE LAMB</span></div></section>
      <section className="marquee"><div>FILMMAKING <b>✦</b> VIDEO EDITING <b>✦</b> FILM EDITING <b>✦</b> PHOTOGRAPHY <b>✦</b> FILMMAKING <b>✦</b> VIDEO EDITING <b>✦</b></div></section>
      <section className="about section" id="about"><div className="section-label">01 / ABOUT THE LAMB</div><div className="about-content"><h2 className="reveal">I make stories<br />feel <em>alive.</em></h2><div className="about-side reveal"><p>My work lives at the intersection of music, movement, and honest human moments. Every frame is considered. Every cut has a reason.</p><a href="mailto:hello@thelamb.link" className="arrow-link">GET IN TOUCH <span>↗</span></a></div></div><div className="service-grid">{[["◐", "Directing", "Concept to final frame. Films that stay with you long after the credits."], ["✂", "Editing", "Rhythm, tone and emotion distilled into an unforgettable cut."], ["◉", "Photography", "Still images with the same energy and considered visual language."]].map(([icon, title, text], i) => <article className="service-card reveal" key={title}><span>0{i + 1}</span><div className="card-icon">{icon}</div><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      <section className="work section" id="work"><div className="work-heading"><div className="section-label">02 / SELECTED MOTION</div><p>Drag to rotate / click a frame to play</p></div><h2 className="reveal">Stories in <em>motion.</em></h2><div className="carousel-wrap"><button className="carousel-arrow prev" onClick={() => move(-1)} aria-label="Previous project">←</button><div className="carousel-stage" onPointerDown={event => setDragStart(event.clientX)} onPointerUp={event => { if (dragStart !== null && Math.abs(event.clientX - dragStart) > 35) move(event.clientX < dragStart ? 1 : -1); setDragStart(null); }}>{homeVideos.map((item, index) => { let distance = index - activeProject; if (distance > homeVideos.length / 2) distance -= homeVideos.length; if (distance < -homeVideos.length / 2) distance += homeVideos.length; const active = distance === 0; const thumb = asDriveImage(item.drive); const fallback = asDriveImageFallback(item.drive); return <article key={item.title} className={`project-card ${active ? "active" : ""}`} style={{ transform: `translate(-50%, -50%) translateX(${distance * 215}px) translateZ(${-Math.abs(distance) * 160}px) rotateY(${distance * -18}deg)`, opacity: Math.abs(distance) > 2 ? 0 : 1, zIndex: 10 - Math.abs(distance) }} onClick={() => active ? openVideo(item) : setActiveProject(index)}><img src={thumb} alt={`${item.title} thumbnail`} loading="lazy" onError={event => { if (event.currentTarget.src !== fallback) event.currentTarget.src = fallback; }} /><div className="project-info"><span>{item.type}</span><h3>{item.title}</h3></div><span className="play-badge">▶</span></article>; })}</div><button className="carousel-arrow next" onClick={() => move(1)} aria-label="Next project">→</button><div className="carousel-dots">{homeVideos.map((item, index) => <button key={item.title} className={index === activeProject ? "active" : ""} onClick={() => setActiveProject(index)} aria-label={`Show project ${index + 1}`} />)}</div></div><div className="see-more-wrap"><Link className="button outline" href="/videos">See more films <span>→</span></Link></div></section>
      <section className="gallery section" id="gallery"><div className="gallery-heading"><div><div className="section-label">03 / STILL FRAMES</div><h2>Every frame has<br />a <em>heartbeat.</em></h2></div><p>SELECT A FRAME<br />TO EXPAND</p></div><div className="arc-gallery">{homePhotos.map((url, index) => { const image = asDriveImage(url); const fallback = asDriveImageFallback(url); return <button key={url} className={`photo-card ${index === activePhoto ? "active" : ""}`} data-num={`0${index + 1}`} onClick={() => index === activePhoto ? setPhoto(image) : setActivePhoto(index)} aria-label={`View photo ${index + 1}`}><img src={image} alt={`Portfolio photograph ${index + 1}`} loading="lazy" onError={event => { if (event.currentTarget.src !== fallback) event.currentTarget.src = fallback; }} /></button>; })}</div><div className="gallery-caption"><span>THE LAMB / ARCHIVE 01</span><span>01 — 07</span></div><div className="see-more-wrap"><Link className="button outline" href="/photos">See more frames <span>→</span></Link></div></section>
      <section className="services section" id="services">
        <div className="section-label">04 / SERVICES</div>
        <h2 className="reveal">The Lamb <em>services.</em></h2>

        <div className="category-head reveal">
          <p className="eyebrow"><span /> FILM &amp; VIDEO PRODUCTION</p>
          <p className="category-intro">I create cinematic visual stories for brands, organisations, artists and individuals — from concept and production to final delivery.</p>
        </div>
        <div className="pricing-grid">
          {filmServices.map((service, i) => (
            <Reveal key={service.title} delay={i * 60} className="pricing-card">
              <span className="pricing-num">0{i + 1}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <span className="price-tag">{service.price}</span>
            </Reveal>
          ))}
        </div>

        <div className="how-block reveal">
          <div className="section-label">HOW I WORK</div>
          <div className="how-grid">
            <h3>Every project<br />is <em>different.</em></h3>
            <div className="how-copy">
              <p>After understanding your brief, creative direction, production requirements and desired deliverables, I provide a tailored quotation for your project.</p>
              <p>For production projects, pricing may vary depending on filming duration, locations, equipment, crew, logistics and post-production requirements.</p>
              <a className="arrow-link" href="mailto:scnthelamb@gmail.com">HAVE A PROJECT IN MIND? LET&apos;S TALK <span>↗</span></a>
            </div>
          </div>
        </div>

        <div className="rule" />

        <div className="category-head reveal">
          <p className="eyebrow"><span /> YOUTUBE &amp; SOCIAL MEDIA EDITING</p>
        </div>
        <div className="pricing-grid pricing-grid-three">
          {editingServices.map((service, i) => (
            <Reveal key={service.title} delay={i * 60} className="pricing-card">
              <span className="pricing-num">0{i + 1}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <span className="price-tag">{service.price}</span>
            </Reveal>
          ))}
        </div>
        <p className="pricing-footnote">Pricing is based on video length, volume of raw footage, editing complexity, graphics, captions, sound design, turnaround time and number of revisions.</p>
      </section>
      <section className="contact section"><p className="eyebrow"><span /> HAVE A STORY TO TELL?</p><h2>Let&apos;s make it<br /><em>unmissable.</em></h2><a className="contact-email" href="mailto:scnthelamb@gmail.com">hello@thelamb.com <span>↗</span></a></section>
    </main><footer><a className="brand" href="#top">THE LAMB</a><p>© 2026 / ALL RIGHTS RESERVED</p><div><a href="#">Instagram</a></div></footer>
    {video && <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={`${video.title} video`} onClick={() => setVideo(null)}><div className="media-modal" onClick={event => event.stopPropagation()}><button className="modal-close" onClick={() => setVideo(null)} aria-label="Close video">×</button><iframe src={asDriveEmbed(video.drive)} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen title={video.title} loading="eager" /></div></div>}
    {photo && <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Selected portfolio photograph" onClick={() => setPhoto(null)}><div className="photo-modal" onClick={event => event.stopPropagation()}><button className="modal-close" onClick={() => setPhoto(null)} aria-label="Close photo">×</button><img src={photo} alt="Selected portfolio photograph" onError={event => { const fallback = asDriveImageFallback(photo); if (event.currentTarget.src !== fallback) event.currentTarget.src = fallback; }} /></div></div>}
  </>;
}
