import React, { useState } from "react";
import "./Faq.css";

// Import images from Assets folder
import bgImage from "../Assets/bg.png";
import circuitPattern from "../Assets/aids.png"; // example for side decorations

export default function FAQ() {
  const [expanded, setExpanded] = useState(null);

  return (
    <div
      className="faq-page"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
        backgroundPosition: "center",
      }}
    >
      {/* Background particles */}
      <div className="bg-particles" id="particles"></div>

      {/* Side decorations */}
      <div className="side-decoration left">
        <img src={circuitPattern} alt="circuit" />
      </div>
      <div className="side-decoration right">
        <img src={circuitPattern} alt="circuit" />
      </div>

      {/* Main content */}
      <section className="container">
        <h1 className="title">Frequently Asked Questions</h1>

        <div className="faq-container">
          {[
            {
              icon: "⚙",
              q: "What is Sambhav 3.0?",
              a: "Sambhav 3.0 is D.Y. Patil College of Engineering's premier technical festival"
            },
            {
              icon: "📝",
              q: "How do I register for events?",
              a: "Registration is unavailable in this historical archive."
            },
            {
              icon: "👥",
              q: "Who can participate?",
              a: "All engineering students from recognized colleges"
            },
            {
              icon: "🎯",
              q: "What are the event categories?",
              a: "Events span across Programming & AI,Robotics & Automation,Logical & aptitude"
            },
            {
              icon: "🏆",
              q: "Are there prizes and certificates?",
              a: "The archived event pages describe original prizes where listed; no current prize or internship offer is implied."
            }
          ].map((faq, i) => (
            <div className={`faq-item ${expanded === i ? "expanded" : ""}`} key={i}>
              <button type="button" className="faq-question" aria-expanded={expanded === i} aria-controls={`faq-answer-${i}`} onClick={() => setExpanded(expanded === i ? null : i)}>
                <span className="faq-icon" aria-hidden="true">{faq.icon}</span>
                <span className="faq-label">{faq.q}</span>
                <span className="expand-icon" aria-hidden="true">+</span>
              </button>
              <div id={`faq-answer-${i}`} hidden={expanded !== i} className="faq-answer">{faq.a}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
