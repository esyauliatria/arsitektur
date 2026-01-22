import React from "react";

function Layanan() {
  const whatsappNumber = "628812881241";

  // Data layanan desain
  const layananDesain = [
    { jenis: "Desain Minimalis", ukuran: "100 m²", luas: "80 m²", harga: "Hubungi CS kami" },
    { jenis: "Desain Modern", ukuran: "150 m²", luas: "120 m²", harga: "Hubungi CS kami" },
    { jenis: "Desain Klasik", ukuran: "200 m²", luas: "150 m²", harga: "Hubungi CS kami" },
  ];

  const layananPerbaikan = [
    { nama: "Renovasi Rumah", deskripsi: "Perbaikan dan renovasi rumah agar lebih nyaman dan modern." },
    { nama: "Desain Interior", deskripsi: "Penataan interior rumah atau kantor sesuai estetika & fungsi." },
    { nama: "Rancangan Anggaran Bangunan", deskripsi: "Estimasi biaya pembangunan secara profesional." },
    { nama: "Konsultasi Arsitektur", deskripsi: "Saran & solusi desain untuk proyek arsitektur Anda." },
  ];

  const katalogRumah = [
    { nama: "Rumah Minimalis Modern", tipe: "36/72", lokasi: "Banjarnegara", harga: "Rp 500.000.000", gambar: "/images/katalog1.jpg" },
    { nama: "Rumah Klasik Elegan", tipe: "45/90", lokasi: "Banjarnegara", harga: "Rp 750.000.000", gambar: "/images/katalog2.jpg" },
    { nama: "Rumah Modern Tropis", tipe: "60/120", lokasi: "Banjarnegara", harga: "Rp 1.000.000.000", gambar: "/images/katalog3.jpg" },
  ];

  const generateWA = (item) => {
    const text = `Halo, saya ingin memesan layanan desain.\nJenis: ${item.jenis}\nUkuran Tanah: ${item.ukuran}\nLuas Rumah: ${item.luas}\nHarga: ${item.harga}`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const generateWARepair = (item) => {
    const text = `Halo, saya ingin menggunakan layanan: ${item.nama}`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div
      className="container-fluid text-white py-5"
      style={{ background: "linear-gradient(135deg, #000000, #111111)" }}
    >
      {/* Layanan Desain */}
      <h1 className="text-center fw-bold mb-4" style={{ color: "#FFD700" }}>
        Layanan Desain
      </h1>
      <div className="table-responsive mb-5 px-3">
        <table className="table text-center table-dark table-hover"
          style={{ borderRadius: "10px", overflow: "hidden" }}>
          <thead style={{ backgroundColor: "#1c1c1c" }}>
            <tr>
              <th>Jenis Desain</th>
              <th>Ukuran Tanah</th>
              <th>Luas Rumah</th>
              <th>Harga</th>
            </tr>
          </thead>
          <tbody>
            {layananDesain.map((item, index) => (
              <tr key={index}>
                <td>{item.jenis}</td>
                <td>{item.ukuran}</td>
                <td>{item.luas}</td>
                <td>
                  <a href={generateWA(item)} target="_blank" rel="noopener noreferrer"
                    className="btn fw-bold"
                    style={{ backgroundColor: "#FFD700", borderRadius: "30px" }}>
                    {item.harga}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Layanan Perbaikan */}
      <h1 className="text-center fw-bold mb-4" style={{ color: "#FFD700" }}>
        Layanan Perbaikan
      </h1>
      <div className="row mb-5 px-3">
        {layananPerbaikan.map((item, index) => (
          <div className="col-md-6 mb-4" key={index}>
            <div
              className="card h-100 text-white shadow-lg border-0"
              style={{ backgroundColor: "#1a1a1a", borderRadius: "15px", transition: "0.3s" }}
              onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-6px)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              <div className="card-body">
                <h5 className="card-title fw-bold" style={{ color: "#FFD700" }}>
                  {item.nama}
                </h5>
                <p className="card-text">{item.deskripsi}</p>
                <a href={generateWARepair(item)} target="_blank" rel="noopener noreferrer"
                  className="btn fw-bold mt-2"
                  style={{ backgroundColor: "#FFD700", borderRadius: "30px" }}>
                  Pesan Sekarang
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Katalog Rumah */}
      <h1 className="text-center fw-bold my-4" style={{ color: "#FFD700" }}>
        Katalog Rumah
      </h1>
      <div className="row px-3">
        {katalogRumah.map((rumah, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div
              className="card h-100 shadow-lg border-0"
              style={{ borderRadius: "15px", overflow: "hidden", transition: "0.3s" }}
              onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <img src={rumah.gambar} alt={rumah.nama} style={{ height: "230px", objectFit: "cover" }} />
              <div className="card-body">
                <h5 className="fw-bold" style={{ color: "#000" }}>{rumah.nama}</h5>
                <p className="card-text mb-1">Tipe: {rumah.tipe}</p>
                <p className="card-text mb-1">Lokasi: {rumah.lokasi}</p>
                <p className="fw-bold mb-3">{rumah.harga}</p>
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                    `Halo, saya tertarik dengan ${rumah.nama} di ${rumah.lokasi} dengan harga ${rumah.harga}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn fw-bold"
                  style={{ backgroundColor: "#FFD700", borderRadius: "30px" }}
                >
                  Hubungi Kami
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Layanan;
