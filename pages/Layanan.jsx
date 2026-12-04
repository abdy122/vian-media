import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../src/components/Footer";
import Header from "../src/components/Header";

import liveImage from "../src/assets/image/service1.jpeg";
import videoImage from "../src/assets/image/service-2.jpeg";
import photographyImage from "../src/assets/image/service3.jpeg";
import productionImage from "../src/assets/image/service4.jpeg";
import comboImage from "../src/assets/image/service5.jpeg";
import bundlingImage from "../src/assets/image/hero-image2.jpeg";

const services = [
  {
    name: "Live Streaming",
    category: "livestreaming",
    image: liveImage,
    description:
      "Solusi siaran langsung berkualitas untuk konser, seminar, webinar, acara sekolah, dan berbagai event lainnya.",
    features: ["Multi-camera", "Monitoring live", "Streaming ke platform"],
  },
  {
    name: "Video Dokumentasi",
    category: "video",
    image: videoImage,
    description:
      "Pengambilan gambar dokumenter dan profil yang sinematik untuk kegiatan, perusahaan, organisasi, serta acara spesial.",
    features: [
      "Konsep & sinopsis",
      "Pengambilan gambar",
      "Editing profesional",
    ],
  },
  {
    name: "Fotografi Profesional",
    category: "fotografi",
    image: photographyImage,
    description:
      "Layanan fotografi komersial, acara, produk, dan portrait dengan hasil tajam serta pencahayaan yang memukau.",
    features: ["Konsep kreatif", "Peralatan profesional", "Retouching foto"],
  },
  {
    name: "Produksi Konten",
    category: "produksi",
    image: productionImage,
    description:
      "Produksi konten podcast, series, dan media digital yang dikemas sesuai identitas serta tujuan audiens Anda.",
    features: ["Perencanaan konsep", "Produksi & rekam", "Post-production"],
  },
  {
    name: "Paket Kombo",
    category: "kombo",
    image: comboImage,
    description:
      "Paket terintegrasi yang menggabungkan dokumentasi foto dan video untuk liputan acara yang lebih lengkap.",
    features: ["Foto + video", "Tim produksi", "Dokumentasi lengkap"],
  },
  {
    name: "Paket Bundling",
    category: "bundling",
    image: bundlingImage,
    description:
      "Solusi hemat dan fleksibel untuk kebutuhan produksi, penyewaan peralatan, editing, serta distribusi konten.",
    features: ["Harga lebih hemat", "Paket fleksibel", "Tim & peralatan"],
  },
];

const categories = [
  ["semua", "Semua Kategori"],
  ["livestreaming", "Live Streaming"],
  ["video", "Video Dokumentasi"],
  ["fotografi", "Fotografi"],
  ["produksi", "Produksi Konten"],
  ["kombo", "Paket Kombo"],
  ["bundling", "Paket Bundling"],
];

export default function Layanan() {
  const [activeFilter, setActiveFilter] = useState("semua");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filteredServices = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    return services.filter((service) => {
      const matchesCategory =
        activeFilter === "semua" || service.category === activeFilter;
      const matchesSearch =
        !keyword ||
        `${service.name} ${service.description}`
          .toLowerCase()
          .includes(keyword);
      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, search]);

  const resetSearch = () => {
    setSearch("");
    setActiveFilter("semua");
  };

  const bookService = (name) => {
    navigate("/Booking", { state: { service: name } });
  };

  return (
    <>
      <Header />

      <main className="min-h-screen bg-slate-50 font-custom-poppins">
        <section className="relative overflow-hidden bg-linear-to-br from-slate-950 via-blue-950 to-blue-700 px-6 py-16 text-white md:py-24">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />
          <div className="absolute -bottom-24 left-10 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="relative mx-auto max-w-6xl text-center">
            <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold tracking-wide">
              Creative Production Service
            </span>
            <h1 className="text-4xl font-poppins font-black md:text-6xl">
              Layanan Profesional Kami
            </h1>
            <p className="mx-auto mt-5 max-w-3xl text-base text-blue-100 md:text-lg">
              Solusi kreatif berkualitas tinggi untuk produksi video, siaran
              langsung, fotografi, dan kebutuhan media Anda.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12">
          <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-lg md:p-6">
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
                placeholder="Cari layanan..."
                aria-label="Cari layanan"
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

          {filteredServices.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((service, index) => (
                <article
                  key={service.name}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-slate-950/80 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">
                      ({String(index + 1).padStart(2, "0")})
                    </span>
                  </div>

                  <div className="flex min-h-72 flex-col p-6">
                    <h2 className="text-xl font-black text-slate-900">
                      {service.name}
                    </h2>
                    <p className="mt-3 grow text-sm leading-relaxed text-slate-500">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-sm font-semibold text-slate-700"
                        >
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-xs text-blue-700">
                            ✓
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => bookService(service.name)}
                      className="mt-6 w-full rounded-xl bg-blue-700 py-3 text-sm font-bold text-white shadow-md shadow-blue-700/20"
                    >
                      Booking Layanan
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
                Layanan tidak ditemukan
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

          <div className="mt-12 overflow-hidden rounded-3xl bg-linear-to-r from-blue-950 to-blue-600 px-6 py-10 text-center text-white md:px-12">
            <h2 className="text-2xl font-black md:text-3xl">
              Siap Mewujudkan Proyek Kreatif Anda?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-blue-100 md:text-base">
              Konsultasikan kebutuhan media Anda dengan tim profesional kami dan
              pilih layanan yang tepat untuk hasil terbaik.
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
