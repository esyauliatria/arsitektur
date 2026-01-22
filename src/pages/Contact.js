import React, { useState } from "react";

function Contact() {
  const whatsappNumber = "628812881241";
  const tiktokURL =
    "https://www.tiktok.com/@rizkyeka.design?_r=1&_t=ZS-9248CgjRhe0";

  const [form, setForm] = useState({ nama: "", email: "", pesan: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Terima kasih, ${form.nama}! Kritik & saran Anda telah diterima.`);
    setForm({ nama: "", email: "", pesan: "" });
  };

  return (
    <div
      className="container-fluid py-5 text-light"
      style={{
        background: "linear-gradient(135deg, #000000, #111111)",
        minHeight: "100vh",
      }}
    >
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="fw-bold" style={{ color: "#FFD700" }}>
          Hubungi Kami
        </h1>
        <p className="text-light fs-5 mt-2">
          Masukan Anda membantu kami menjadi lebih baik setiap hari.
        </p>
      </div>

      {/* Form */}
      <div className="row justify-content-center">
        <div className="col-md-7">
          <div
            className="card shadow-lg p-4 border-0"
            style={{
              backgroundColor: "rgba(255,255,255,0.08)",
              borderRadius: "18px",
              backdropFilter: "blur(5px)",
            }}
          >
            <h4 className="fw-bold text-center mb-4" style={{ color: "#FFD700" }}>
              Form Kritik & Saran
            </h4>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Nama</label>
                <input
                  type="text"
                  name="nama"
                  className="form-control"
                  value={form.nama}
                  onChange={handleChange}
                  placeholder="Masukkan nama lengkap"
                  required
                  style={{ borderRadius: "10px" }}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Masukkan email aktif"
                  required
                  style={{ borderRadius: "10px" }}
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Pesan / Kritik & Saran
                </label>
                <textarea
                  name="pesan"
                  className="form-control"
                  rows="5"
                  value={form.pesan}
                  onChange={handleChange}
                  placeholder="Tulis pesan Anda..."
                  required
                  style={{ borderRadius: "10px" }}
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn w-100 py-2 fw-bold"
                style={{
                  backgroundColor: "#FFD700",
                  borderRadius: "30px",
                  fontSize: "18px",
                  transition: "0.3s",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.transform = "scale(1.03)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Social Contact */}
      <div className="text-center mt-5">
        <h5 className="fw-bold mb-3" style={{ color: "#FFD700" }}>
          Atau hubungi kami melalui
        </h5>
        <div className="d-flex justify-content-center gap-3">
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn fw-semibold px-4 py-2"
            style={{
              backgroundColor: "#25D366",
              borderRadius: "30px",
              transition: "0.3s",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.transform = "translateY(-4px)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            WhatsApp
          </a>

          <a
            href={tiktokURL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn fw-semibold px-4 py-2"
            style={{
              backgroundColor: "#000",
              color: "#fff",
              borderRadius: "30px",
              transition: "0.3s",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.transform = "translateY(-4px)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            TikTok
          </a>
        </div>
      </div>
    </div>
  );
}

export default Contact;
