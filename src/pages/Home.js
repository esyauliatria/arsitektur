import React from "react";

function Home() {
  return (
    <div
      className="container-fluid text-white min-vh-100 py-5"
      style={{ background: "linear-gradient(135deg, #000000, #111111)" }}
    >
      {/* Header / Hero Section */}
      <header className="text-center mb-5">
        <h1 className="fw-bold display-4 mb-3" style={{ color: "#FFD700" }}>
          Rizky Eka Design
        </h1>
        <p className="lead text-light mb-4">
          Solusi desain profesional untuk kebutuhan branding, bisnis, dan personal.
        </p>
        <a
          href="/layanan"
          className="btn btn-lg px-4"
          style={{
            backgroundColor: "#FFD700",
            fontWeight: "bold",
            borderRadius: "30px",
          }}
        >
          Lihat Layanan Kami
        </a>
      </header>

      {/* Tentang Kami */}
      <section className="mb-5 px-2 px-md-5">
        <h2 className="fw-bold mb-3" style={{ color: "#FFD700" }}>
          Tentang Kami
        </h2>
        <p className="text-light fs-5" style={{ lineHeight: "1.7" }}>
          Rizky Eka Design adalah studio desain profesional yang berfokus pada
          pembuatan identitas visual, branding, desain logo, ilustrasi, dan
          kebutuhan digital bisnis. Kami membantu membangun citra visual yang
          kuat, modern, dan bernilai tinggi untuk meningkatkan daya tarik dan kepercayaan audiens.
        </p>
      </section>

      {/* Layanan Unggulan */}
      <section className="mb-5 px-2 px-md-5">
        <h2 className="fw-bold mb-4" style={{ color: "#FFD700" }}>
          Layanan Unggulan
        </h2>
        <div className="row">
          {[
            {
              title: "Desain Logo",
              desc: "Logo eksklusif dengan karakter profesional & khas.",
            },
            {
              title: "Branding & Identity",
              desc: "Membangun citra bisnis yang kuat dengan identitas visual berkualitas.",
            },
            {
              title: "Desain Digital & Social Media",
              desc: "Konten digital kreatif untuk meningkatkan engagement dan kredibilitas.",
            },
          ].map((item, index) => (
            <div key={index} className="col-md-4 mb-4">
              <div
                className="card h-100 text-white shadow-lg border-0"
                style={{
                  backgroundColor: "#1a1a1a",
                  transition: "0.3s",
                  borderRadius: "15px",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.transform = "translateY(-6px)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >
                <div className="card-body text-center p-4">
                  <h5 className="fw-bold mb-3" style={{ color: "#FFD700" }}>
                    {item.title}
                  </h5>
                  <p className="text-light">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Keunggulan */}
      <section className="mb-5 px-2 px-md-5 text-center">
        <h2 className="fw-bold mb-4" style={{ color: "#FFD700" }}>
          Kenapa Memilih Kami?
        </h2>
        <div className="row text-light fs-5 justify-content-center">
          {[
            "Hasil desain premium & eksklusif",
            "Proses cepat & komunikatif",
            "Dapat revisi sesuai kebutuhan",
            "Harga fleksibel sesuai budget",
          ].map((v, i) => (
            <div key={i} className="col-md-3 mb-3">
              ✔ {v}
            </div>
          ))}
        </div>
      </section>


      {/* CTA Terakhir */}
      <section className="text-center mt-5">
        <h2 className="fw-bold mb-3" style={{ color: "#FFD700" }}>
          Siap Meningkatkan Branding Anda?
        </h2>
        <p className="text-light fs-5 mb-4">
          Mulai proyek desain Anda bersama kami untuk pengalaman profesional
          dan hasil berkualitas premium.
        </p>
        <a
          href="/contact"
          className="btn btn-lg px-4 me-3"
          style={{
            backgroundColor: "#FFD700",
            fontWeight: "bold",
            borderRadius: "30px",
          }}
        >
          Hubungi via Form
        </a>
        <a
          href="https://wa.me/628812881241"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-lg px-4 mt-3 mt-md-0"
          style={{
            backgroundColor: "#25D366",
            fontWeight: "bold",
            borderRadius: "30px",
            color: "white",
          }}
        >
          Chat WhatsApp
        </a>
      </section>
    </div>
  );
}

export default Home;
