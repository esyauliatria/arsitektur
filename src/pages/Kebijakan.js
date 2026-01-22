import React from "react";

function SyaratKetentuan() {
  return (
    <div
      className="container-fluid py-5"
      style={{
        background: "linear-gradient(135deg, #000000, #111111)",
        color: "#fff",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          maxWidth: "950px",
          margin: "auto",
          background: "rgba(255,255,255,0.06)",
          padding: "45px 55px",
          borderRadius: "14px",
          backdropFilter: "blur(6px)",
          boxShadow: "0 6px 25px rgba(0,0,0,0.45)",
          animation: "fadeIn 0.7s ease",
        }}
      >
        {/* Judul */}
        <h1
          className="fw-bold text-center"
          style={{
            marginBottom: "25px",
            color: "#FFD700",
            fontSize: "42px",
          }}
        >
          📄 Syarat & Ketentuan Layanan
        </h1>

        {/* Deskripsi pembuka */}
        <p className="fs-5" style={{ lineHeight: "1.8" }}>
          Terima kasih telah memilih layanan <strong>Rizky Eka Design</strong>.
          Dengan menggunakan layanan kami, Anda dianggap telah membaca,
          memahami, dan menyetujui seluruh syarat & ketentuan di bawah ini.
        </p>

        <hr style={{ borderColor: "rgba(255,255,255,0.15)" }} />

        {/* Bagian isi */}
        <div style={{ marginTop: "25px" }}>
          <h3 style={{ color: "#FFD700" }}>1. Ruang Lingkup Layanan</h3>
          <p style={{ lineHeight: "1.8" }}>
            Layanan kami meliputi konsultasi arsitektur, desain 2D/3D,
            pembangunan, RAB, dan renovasi bangunan sesuai kesepakatan.
          </p>
        </div>

        <div style={{ marginTop: "25px" }}>
          <h3 style={{ color: "#FFD700" }}>2. Pemesanan & Pembayaran</h3>
          <ul style={{ lineHeight: "1.8" }}>
            <li>Client wajib memberikan data dan kebutuhan secara lengkap.</li>
            <li>Pengerjaan proyek dimulai setelah pembayaran DP.</li>
            <li>Pelunasan dilakukan sebelum penyerahan file final.</li>
          </ul>
        </div>

        <div style={{ marginTop: "25px" }}>
          <h3 style={{ color: "#FFD700" }}>3. Revisi</h3>
          <p style={{ lineHeight: "1.8" }}>
            Revisi diberikan sesuai paket layanan. Revisi besar di luar
            kesepakatan awal akan dikenakan biaya tambahan.
          </p>
        </div>

        <div style={{ marginTop: "25px" }}>
          <h3 style={{ color: "#FFD700" }}>4. Hak Cipta Desain</h3>
          <p style={{ lineHeight: "1.8" }}>
            Seluruh desain merupakan karya <strong>Rizky Eka Design</strong>.
            Client berhak menggunakan desain untuk keperluan proyek pribadi,
            namun dilarang memperjualbelikan ulang atau mengklaim sebagai pembuat.
          </p>
        </div>

        <div style={{ marginTop: "25px" }}>
          <h3 style={{ color: "#FFD700" }}>5. Pembatalan Proyek</h3>
          <p style={{ lineHeight: "1.8" }}>
            Pembatalan sepihak oleh client membuat DP tidak dapat dikembalikan.
            Jika pembatalan dilakukan oleh pihak kami, pembayaran dikembalikan
            100%.
          </p>
        </div>

        <div style={{ marginTop: "25px" }}>
          <h3 style={{ color: "#FFD700" }}>6. Kerahasiaan Data Client</h3>
          <p style={{ lineHeight: "1.8" }}>
            Seluruh data dan dokumen client dijamin kerahasiaannya dan hanya
            digunakan untuk keperluan proyek.
          </p>
        </div>

        <div style={{ marginTop: "25px" }}>
          <h3 style={{ color: "#FFD700" }}>7. Kontak Bantuan</h3>
          <p style={{ lineHeight: "1.8" }}>
            Untuk pertanyaan atau kebutuhan bantuan, hubungi kami:
            <br />
            📞 WhatsApp: <strong>0881-2881-241</strong>
            <br />
            ✉ Email: <strong>rizkyekadesign@gmail.com</strong>
          </p>
        </div>

        {/* Footer */}
        <p
          className="mt-5 text-center"
          style={{ fontStyle: "italic", opacity: 0.8 }}
        >
          Dokumen ini dapat diperbarui sewaktu-waktu tanpa pemberitahuan
          terlebih dahulu sesuai kebijakan perusahaan.
        </p>
      </div>

      {/* Animasi */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
}

export default SyaratKetentuan;
