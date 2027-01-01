// src/components/Layout/Layout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar.jsx";
import "./Layout.css";

export default function Layout() {
  return (
    <>
      <a className="skip-link" href="#main-content-region">Skip to content</a>
      <Navbar />
      <main className="layout-main" id="main-content-region" tabIndex={-1}>
        <p className="archive-notice">Sambhav 3.0 · February 2026 archive. Registration and live results are not available here.</p>
        <div className="container">
          {/* Child routes will render here */}
          <Outlet />
        </div>
      </main>
      {/* optional footer */}
    </>
  );
}
