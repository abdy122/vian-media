import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../src/components/Footer";
import Header from "../src/components/Header";

import sonyPmw from "../src/assets/image/sony pmw.jpg";
import sonyA6700 from "../src/assets/image/sonya6.jpg";
import sonyLens from "../src/assets/image/sony50mm.jpg";
import sigmaLens from "../src/assets/image/sigma18.jpg";
import takaraMic from "../src/assets/image/takara.jpg";
import mAudio from "../src/assets/image/maudio.jpg";
import takaraTripod from "../src/assets/image/takarahydro.jpg";
import godox from "../src/assets/image/gordox.jpg";
import accsoonVideo from "../src/assets/image/akson.jpg";
import djiMini from "../src/assets/image/djimini.jpg";
import djiGimbal from "../src/assets/image/djirs3.jpg";
import accsoonCom from "../src/assets/image/accsooncomose.jpg";
import asusLaptop from "../src/assets/image/asustuf.jpg";
import switcher from "../src/assets/image/6.jpg";

const equipment = [
  {
    name: "Sony PMW 200",
    category: "kamera",
    image: sonyPmw,
    specs: 'Professional camcorder, 1/2.8" Exmor CMOS, Full HD',
  },
  {
    name: "Sony a6700 Mirrorless Camera",
    category: "kamera",
    image: sonyA6700,
    specs: "APS-C Mirrorless, 26MP, 4K 120p, AI Autofocus",
  },
  {
    name: "Sony E 50mm f1.8 OSS Lens",
    category: "lensa",
    image: sonyLens,
    specs: "Prime lens, f/1.8 aperture, Optical SteadyShot",
  },
  {
    name: "Sigma 18-50mm f2.8 DC DN",
    category: "lensa",
    image: sigmaLens,
    specs: "Zoom lens, constant f/2.8, for Sony E mount",
  },
  {
    name: "Takara Intro X3 Digital Wireless Mic",
    category: "audio",
    image: takaraMic,
    specs: "Dual wireless microphone with charging case",
  },
  {
    name: "M-audio MTRACK DUO Soundcard",
    category: "audio",
    image: mAudio,
    specs: "USB audio interface, 2-in/2-out, 48kHz",
  },
  {
    name: "Takara Hydro B18 Tripod",
    category: "stabilizer",
    image: takaraTripod,
    specs: "Professional video tripod with fluid head",
  },
  {
    name: "Godox Studio Flash Starter Pack",
    category: "lighting",
    image: godox,
    specs: "Studio lighting kit with lightstand",
  },
  {
    name: "Accsoon CineView SE",
    category: "kamera",
    image: accsoonVideo,
    specs: "Wireless video transmission system",
  },
  {
    name: "DJI Mini 3 with RC Remote",
    category: "kamera",
    image: djiMini,
    specs: "Compact drone with 4K camera",
  },
  {
    name: "DJI RS3 Mini",
    category: "stabilizer",
    image: djiGimbal,
    specs: "Compact 3-axis gimbal stabilizer",
  },
  {
    name: "Accsoon COMO SE 4R",
    category: "audio",
    image: accsoonCom,
    specs: "Wireless intercom system (1 host, 4 remotes)",
  },
  {
    name: "ASUS TUF A15 FA506NCR",
    category: "kamera",
    image: asusLaptop,
    specs: "Ryzen 7, 8GB RAM, 512GB SSD, RTX3050",
  },
  {
    name: "SWITCHER CUSTOM",
    category: "kamera",
    image: switcher,
    specs: "Custom video switcher system",
  },
];

const categories = [
  ["semua", "Semua Kategori"],
  ["kamera", "Kamera"],
  ["lensa", "Lensa"],
  ["lighting", "Lighting"],
  ["audio", "Audio"],
  ["stabilizer", "Stabilizer"],
];

export default function Peralatan() {
  const [activeFilter, setActiveFilter] = useState("semua");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filteredEquipment = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    return equipment.filter((item) => {
      const matchesCategory =
        activeFilter === "semua" || item.category === activeFilter;
      const matchesSearch =
        !keyword ||
        `${item.name} ${item.specs}`.toLowerCase().includes(keyword);
      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, search]);

  const bookEquipment = (name) => {
    navigate("/Booking", { state: { equipment: name } });
  };

  const resetSearch = () => {
    setSearch("");
    setActiveFilter("semua");
  };

  return (
    <>
      <Header />

      <main className="min-h-screen bg-slate-50 font-custom-poppins">
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-blue-700 px-6 py-16 md:py-24">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />
          <div className="relative mx-auto max-w-6xl text-center text-white">
            <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold tracking-wide">
              Rental &amp; Production Support
            </span>
            <h1 className="text-4xl font-poppins font-black md:text-6xl">
              Peralatan Profesional
            </h1>
            <p className="mx-auto mt-5 max-w-3xl text-base text-blue-100 md:text-lg">
              Sewa peralatan fotografi dan videografi berkualitas tinggi dengan
              kondisi terbaik untuk kebutuhan produksi Anda.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12">
          <div className="rounded-2xl bg-white p-4 shadow-lg md:p-6">
            <div className="relative">
              <svg
                className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Cari peralatan..."
                aria-label="Cari peralatan"
                className="h-14 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {categories.map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setActiveFilter(value)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    activeFilter === value
                      ? "bg-blue-700 text-white shadow-md"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {filteredEquipment.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredEquipment.map((item) => (
                <article
                  key={item.name}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex min-h-60 flex-col p-5">
                    <h2 className="text-lg font-black text-slate-900">
                      {item.name}
                    </h2>
                    <p className="mt-2 grow text-sm leading-relaxed text-slate-500">
                      {item.specs}
                    </p>
                    <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      Tersedia
                    </span>
                    <button
                      type="button"
                      onClick={() => bookEquipment(item.name)}
                      className="mt-4 w-full rounded-xl bg-blue-700 py-3 text-sm font-bold text-white shadow-md shadow-blue-700/20"
                    >
                      Sewa Sekarang
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl bg-white py-16 text-center shadow-md">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-2xl">
                ⌕
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-900">
                Tidak ada peralatan ditemukan
              </h2>
              <p className="mt-2 text-slate-500">
                Coba kata kunci atau kategori yang berbeda.
              </p>
              <button
                type="button"
                onClick={resetSearch}
                className="mt-5 rounded-full bg-blue-700 px-5 py-2.5 text-sm font-bold text-white"
              >
                Reset Pencarian
              </button>
            </div>
          )}

          <div className="mt-12 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-950 to-blue-600 px-6 py-10 text-center text-white md:px-12">
            <h2 className="text-2xl font-black md:text-3xl">
              Butuh Rekomendasi Peralatan?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-blue-100 md:text-base">
              Tim kami siap membantu memilih peralatan yang tepat sesuai
              kebutuhan produksi Anda. Konsultasi gratis.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => navigate("/Kontak")}
                className="rounded-xl border border-white/40 px-5 py-3 text-sm font-bold"
              >
                Hubungi Kami
              </button>
              <button
                type="button"
                onClick={() => navigate("/Booking")}
                className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-800"
              >
                Booking Sekarang
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
