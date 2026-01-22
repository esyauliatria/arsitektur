import React from "react";

function Tentang() {
  return (
    <div className="container-fluid py-5" style={{ backgroundColor: "#000000", minHeight: "100vh" }}>
      <div className="container text-white">
        {/* Judul */}
        <h1 className="text-center fw-bold mb-5 text-warning">Tentang Kami</h1>

        {/* Deskripsi Perusahaan */}
        <section className="mb-5">
          <p className="lead">
            Rizky Eka Design adalah studio arsitektur dan desain interior profesional yang berfokus pada
            menciptakan ruang yang estetik, fungsional, dan sesuai kebutuhan klien. Kami hadir untuk
            membantu Anda mewujudkan rumah impian, ruang kerja ideal, dan desain yang unik sesuai
            gaya hidup modern.
          </p>
        </section>


        {/* Visi */}
        <section className="mb-5">
          <h3 className="fw-bold text-warning mb-3">Visi Kami</h3>
          <p>
            Menjadi studio desain terkemuka yang dikenal dengan kreativitas tinggi, kualitas profesional,
            dan kepuasan klien yang maksimal dalam setiap proyek arsitektur dan interior.
          </p>
        </section>

        {/* Misi */}
        <section className="mb-5">
          <h3 className="fw-bold text-warning mb-3">Misi Kami</h3>
          <ul>
            <li>Menyediakan desain arsitektur yang kreatif dan inovatif.</li>
            <li>Memberikan layanan konsultasi profesional untuk setiap proyek.</li>
            <li>Menciptakan solusi desain yang sesuai budget dan kebutuhan klien.</li>
          </ul>
        </section>

        {/* Nilai-Nilai */}
        <section>
          <h3 className="fw-bold text-warning mb-3">Nilai-Nilai Kami</h3>
          <div className="row">
            <div className="col-md-4 mb-3">
              <div className="card h-100" style={{ backgroundColor: "#FFD700", color: "#000000" }}>
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">Kreativitas</h5>
                  <p className="card-text">Setiap desain kami unik dan inovatif, sesuai kebutuhan klien.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card h-100" style={{ backgroundColor: "#FFD700", color: "#000000" }}>
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">Profesionalisme</h5>
                  <p className="card-text">Kami selalu mengutamakan kualitas dan ketepatan dalam setiap proyek.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card h-100" style={{ backgroundColor: "#FFD700", color: "#000000" }}>
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">Kepuasan Klien</h5>
                  <p className="card-text">Memberikan layanan terbaik agar setiap klien merasa puas dan nyaman.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Tentang;