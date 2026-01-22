import React from "react";
import { Link } from "react-router-dom";
import logo from "./assets/logo.jpg"; // sesuaikan path

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-dark py-3 position-relative">
      <div className="container-fluid">
        {/* Logo di kiri */}
        <Link className="navbar-brand d-flex align-items-center text-white fw-bold fst-italic" to="#">
          <img
            src={logo}
            alt="Logo"
            width="30"
            height="24"
            className="d-inline-block align-text-top me-2"
          />
          Rizky Eka Design
        </Link>

        {/* Tombol hamburger untuk responsive */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarCentered"
          aria-controls="navbarCentered"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse justify-content-center"
          id="navbarCentered"
        >
          <div className="d-flex gap-4">
            <Link className="nav-link text-warning fw-bold" to="/">
              Home
            </Link>
            <Link className="nav-link text-warning fw-bold" to="/layanan">
              Layanan
            </Link>
            <Link className="nav-link text-warning fw-bold" to="/tentang">
              Tentang
            </Link>
            <Link className="nav-link text-warning fw-bold" to="/testimoni">
              Testimoni
            </Link>
            <Link className="nav-link text-warning fw-bold" to="/contact">
              Contact
            </Link>
            <Link className="nav-link text-warning fw-bold" to="/lokasi">
              Lokasi
            </Link>
            <Link className="nav-link text-warning fw-bold" to="/syaratketentuan">
              Kebijakan
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;