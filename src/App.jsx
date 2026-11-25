import { useState } from "react";
import Beranda from "../pages/Beranda";
import Booking from "../pages/Booking";
import Layanan from "../pages/Layanan";
import Peralatan from "../pages/Peralatan";
import Portofolio from "../pages/Portofolio";
import Profil from "../pages/Profil";
import Kontak from "../pages/Kontak";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

export default function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Beranda />} />
          <Route path="/Booking" element={<Booking />} />
          <Route path="/Layanan" element={<Layanan />} />
          <Route path="/Peralatan" element={<Peralatan />} />
          <Route path="/Portofolio" element={<Portofolio />} />
          <Route path="/Profil" element={<Profil />} />
          <Route path="/Kontak" element={<Kontak />} />
        </Routes>
      </Router>
    </>
  );
}
