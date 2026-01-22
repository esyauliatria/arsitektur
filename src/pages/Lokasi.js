import React from "react";

function Lokasi() {
  return (
    <div
      className="container-fluid py-5"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #000000, #111111)",
        textAlign: "center",
        color: "#fff",
      }}
    >
      {/* Judul */}
      <h1
        className="fw-bold mb-3"
        style={{ fontSize: "42px", color: "#FFD700", letterSpacing: "1px" }}
      >
        📍 Lokasi Rizky Eka Design
      </h1>
      <p className="fs-5 text-light">
        Jalan Raya Watukelir Cawas, Klaten, Jawa Tengah
      </p>

      {/* Google Maps */}
      <div className="mt-5">
        <iframe
          title="maps"
          src="https://www.google.com/maps?q=-7.8017383,110.7545624&hl=es;z=16&output=embed"
          width="85%"
          height="450"
          style={{
            border: 0,
            borderRadius: "18px",
            boxShadow: "0 6px 24px rgba(0,0,0,0.35)",
            transition: "0.35s",
          }}
          onMouseOver={(e) =>
            (e.currentTarget.style.transform = "scale(1.02)")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.transform = "scale(1)")
          }
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      {/* Box Info */}
      <div
        className="mt-5 d-inline-block"
        style={{
          background: "rgba(255,255,255,0.08)",
          padding: "30px 45px",
          borderRadius: "16px",
          backdropFilter: "blur(6px)",
          boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
          transition: "0.3s",
        }}
        onMouseOver={(e) =>
          (e.currentTarget.style.transform = "translateY(-6px)")
        }
        onMouseOut={(e) =>
          (e.currentTarget.style.transform = "translateY(0)")
        }
      >
        <strong className="fs-4" style={{ color: "#FFD700" }}>
          Jam Operasional
        </strong>
        <p className="mt-2 fs-5 mb-3">
          Senin – Sabtu : 09.00 – 21.00 WIB <br />
          Minggu : Tutup
        </p>
        <strong className="fs-4" style={{ color: "#FFD700" }}>
          Kontak
        </strong>
        <p className="mt-2 fs-5">
          📞 0881-2881-241 (WhatsApp)
        </p>
      </div>

      {/* CTA Button */}
      <div className="mt-4">
        <a
          href="https://wa.me/628812881241"
          target="_blank"
          rel="noopener noreferrer"
          className="btn fw-bold px-4 py-2"
          style={{
            backgroundColor: "#FFD700",
            color: "#000",
            borderRadius: "30px",
            fontSize: "18px",
            transition: "0.3s",
          }}
          onMouseOver={(e) =>
            (e.currentTarget.style.transform = "scale(1.07)")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.transform = "scale(1)")
          }
        >
          Hubungi via WhatsApp
        </a>
      </div>
    </div>
  );
}

export default Lokasi;
