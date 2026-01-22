import React, { useState } from "react";

function Testimoni() {
  const [testimoniData, setTestimoniData] = useState([
    { nama: "Budi Santoso", rating: 5, komentar: "Desain rumah saya luar biasa!" },
    { nama: "Siti Rahma", rating: 4, komentar: "Tim Rizky Eka Design sangat profesional." },
    { nama: "Andi Wijaya", rating: 5, komentar: "Renovasi rumah selesai tepat waktu." },
  ]);

  const [nama, setNama] = useState("");
  const [komentar, setKomentar] = useState("");
  const [rating, setRating] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nama || !komentar) return;
    const newTestimoni = { nama, rating, komentar };
    setTestimoniData([newTestimoni, ...testimoniData]);
    setNama("");
    setKomentar("");
    setRating(5);
    alert("Terima kasih! Testimoni Anda telah dikirim.");
  };

  const renderStars = (count) => {
    let stars = "";
    for (let i = 0; i < 5; i++) {
      stars += i < count ? "★" : "☆";
    }
    return stars;
  };

  return (
    <div
      className="container-fluid py-5"
      style={{
        background: "linear-gradient(135deg, #000000, #0f0f0f)",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <div className="container">
        <h1
          className="text-center fw-bold mb-4"
          style={{ color: "#FFD700", letterSpacing: "1px" }}
        >
          ★ TESTIMONI KLIEN
        </h1>
        <p className="text-center mb-5 text-light fs-5">
          Ulasan nyata dari klien yang telah bekerja sama dengan Rizky Eka Design
        </p>

        {/* Testimoni List */}
        <div className="row mb-5">
          {testimoniData.map((item, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div
                className="p-4 h-100 shadow"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  borderRadius: "14px",
                  border: "1px solid rgba(255,255,255,0.12)",
                  transition: "0.3s",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.transform = "translateY(-6px)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >
                <p className="fst-italic mb-3" style={{ fontSize: "17px" }}>
                  "{item.komentar}"
                </p>
                <h5 className="fw-bold mb-2">{item.nama}</h5>
                <p
                  style={{
                    color: "#FFD700",
                    fontSize: "20px",
                    textShadow: "0 0 6px rgba(255,255,255,0.4)",
                  }}
                >
                  {renderStars(item.rating)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="row justify-content-center">
          <div className="col-md-7">
            <div
              className="p-4 shadow-lg"
              style={{
                background: "rgba(255,255,255,0.08)",
                borderRadius: "16px",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              <h3
                className="fw-bold mb-4 text-center"
                style={{ color: "#FFD700" }}
              >
                Tambahkan Testimoni Anda
              </h3>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Nama Lengkap</label>
                  <input
                    type="text"
                    className="form-control"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Komentar</label>
                  <textarea
                    className="form-control"
                    value={komentar}
                    onChange={(e) => setKomentar(e.target.value)}
                    rows="3"
                    required
                  ></textarea>
                </div>
                <div className="mb-4">
                  <label className="form-label">Rating</label>
                  <select
                    className="form-select"
                    value={rating}
                    onChange={(e) => setRating(parseInt(e.target.value))}
                  >
                    <option value={5}>★★★★★ (5)</option>
                    <option value={4}>★★★★☆ (4)</option>
                    <option value={3}>★★★☆☆ (3)</option>
                    <option value={2}>★★☆☆☆ (2)</option>
                    <option value={1}>★☆☆☆☆ (1)</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="btn w-100 py-2 fw-bold"
                  style={{
                    backgroundColor: "#FFD700",
                    borderRadius: "30px",
                    fontSize: "18px",
                  }}
                >
                  Kirim Testimoni
                </button>
                <p className="text-center text-light mt-3" style={{ fontSize: "14px" }}>
                  Testimoni akan langsung tampil setelah dikirim ✓
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Testimoni;
