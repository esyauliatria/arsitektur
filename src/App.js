import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Layanan from "./pages/Layanan";
import Tentang from "./pages/Tentang";
import Testimoni from "./pages/Testimoni";
import Contact from "./pages/Contact";
import Lokasi from "./pages/Lokasi";
import SyaratKetentuan from "./pages/Kebijakan";
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/layanan" element={<Layanan />} />
        <Route path="/tentang" element={<Tentang />} />
        <Route path="/testimoni" element={<Testimoni />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/lokasi" element={<Lokasi />} />
        <Route path="/syaratketentuan" element={<SyaratKetentuan />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
