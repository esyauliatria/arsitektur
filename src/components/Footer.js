import React from "react";

function Footer() {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container text-center">
        <h5 className="fw-bold">RizkyEka Design</h5>
        <div className="mb-3">
          <a href="/" className="text-white mx-2 text-decoration-none">Home</a>
          <a href="/layanan" className="text-white mx-2 text-decoration-none">Layanan</a>
          <a href="/tentang" className="text-white mx-2 text-decoration-none">Tentang</a>
          <a href="/testimoni" className="text-white mx-2 text-decoration-none">Testimoni</a>
        </div>
        <div className="mb-3">
          <p className="mb-1">Email: info@rizkyekadesign.com</p>
          <p className="mb-1">Telp: +62 853 2576 9424</p>
          <p className="mb-0">Alamat: Jl. Bulungan, Tanjung Selor, Kalimantan Utara</p>
        </div>
        <small>&copy; {new Date().getFullYear()} Esy Aulia Tri Ananta made with love || All rights reserved.</small>
      </div>
    </footer>
  );
}

export default Footer;