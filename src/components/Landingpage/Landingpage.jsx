import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Landingpage.css";
import mainLogo from "../Assets/logo.png";
import loaderVideo from "../Assets/loadingvideo.mp4";

export default function Landingpage() {
  const [showIntro, setShowIntro] = useState(false);
  return (
      <section id="main-content" className="content archive-hero">
        <img src={mainLogo} alt="Sambhav 3.0" className="archive-logo" />
        <h1 className="tagline">CREATING FUTURE ENDEAVOURS</h1>
        <p className="date">9–10 FEBRUARY 2026</p>
        <Link className="cta-btn" to="/events">EXPLORE ARCHIVED EVENTS</Link>
        <button type="button" className="intro-toggle" onClick={() => setShowIntro(!showIntro)} aria-expanded={showIntro} aria-controls="intro-video">
          {showIntro ? "Hide introduction" : "Show optional introduction"}
        </button>
        <div id="intro-video">
          {showIntro && <video controls playsInline preload="none" src={loaderVideo} aria-label="Historical techfest introduction" />}
        </div>
      </section>
  );
}
