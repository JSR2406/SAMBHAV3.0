import React from "react";
import { Link } from "react-router-dom";
import "./Contact.css";

import logo from "../Assets/logo.png";
import instagram from "../Assets/instagram-new.png";
import linkedin from "../Assets/linkedin-circled--v1.png";


export default function ContactPage() {
  return (
    <div className="contact-wrapper">
      {/* Navbar */}


      {/* Main Contact Page */}
      <div className="contact-page">
        <div className="title-container">
          <h1>Historical venue and contacts</h1>
          <div className="underline"></div>
        </div>

        <div className="main-content">
          {/* Map Section */}
          <div className="map-container">
            <p>Historical venue: D.Y. Patil College of Engineering, Akurdi, Pune.</p>
          </div>

          {/* Contact Info Section */}
          <div className="contact-info-container">
            <div className="contact-info">
              <h2>ARCHIVED CONTACT DETAILS</h2>
              <div className="info-item">D.Y. Patil College of Engineering, Akurdi, Pune</div>
              <div className="info-item">+91 7447819903</div>
              <div className="info-item">+91 6376953742</div>
              <div className="info-item">sambhavdypcoeoffficial@gmail.com</div>
            </div>

            <div className="contact-button-container">
              <p>Contact availability has not been verified.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-grid">
          {/* About */}
          <div className="footer-column">
            <img src={logo} alt="Sambhav Logo" className="footer-logo" />
            <p className="footer-tagline">
              Sambhav 3.0 techfest archive; contact and social information may no longer be current.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/events">Events</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
            </ul>
          </div>

          {/* Connect */}
          <div className="footer-column">
            <h4 className="footer-heading">Connect</h4>
            <p>sambhavdypcoeoffficial@gmail.com</p>
            <div className="social-icons">
              <a href="https://www.instagram.com/sambhav_dypcoe/" target="_blank" rel="noopener noreferrer">
                <img src={instagram} alt="Instagram" className="social-icon" />
              </a>
              <a href="https://www.linkedin.com/in/sambhav-tech-fest-464167259" target="_blank" rel="noopener noreferrer">
                <img src={linkedin} alt="LinkedIn" className="social-icon" />
              </a>

            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 Sambhav Tech Fest. All Rights Reserved.</p>
        </div>

        {/* Credits Section */}
        <div className="footer-credits">
          <h4>Credits</h4>
          <p>
            Shreeraj Babar(Technical Secretary)  , Mayuresh Kalal(Technical Co-Secretary)  , Tushar Pawar(Technical Advisory)  , Janmejay Singh Rathore (Technical Lead)  , Vedant Darange (Technical Co-Lead)  , Anam Patave  , Yash Badane  , Nikita Gadalikar  , Sammrudhi Patabhaje , Trupti Aswar , Prajwal Methe
          </p>
        </div>
      </footer>
    </div>
  );
}
