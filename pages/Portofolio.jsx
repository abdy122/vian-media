import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../src/components/Footer";
import Header from "../src/components/Header";
import BackgroundTitle from "../src/components/ui/BackgroundTitle";
import portfolioItems from "../data/portofolioItems.json";

const categories = [
  "Semua",
  "Olahraga",
  "Pernikahan",
  "Organisasi",
  "Musik",
  "Komunitas",
  "Pendidikan",
  "Festival",
  "Produksi",
];

export default function Portofolio() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filteredItems = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    return portfolioItems.filter((item) => {
      const matchesCategory =
        activeCategory === "Semua" || item.category === activeCategory;
      const matchesSearch =
        !keyword ||
        `${item.title} ${item.category} ${item.description}`
          .toLowerCase()
          .includes(keyword);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const resetFilters = () => {
    setSearch("");
    setActiveCategory("Semua");
  };

  return (
    <>
      <Header />

      <main className="min-h-screen bg-slate-50 font-custom-poppins">
        <BackgroundTitle
          coTitle="Selected Project"
          mainTitle="Portofolio & Liputan Event"
          desc="Dokumentasi karya VIANS MEDIA dari liputan YouTube dan aktivitas
              Instagram dalam bidang olahraga, musik, organisasi, pendidikan,
              festival, serta acara spesial."
        />

        <section className="mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {[
              ["13", "Event Unggulan"],
              ["2024—2026", "Periode Karya"],
              ["9", "Kategori Liputan"],
              ["YouTube", "Konten & Live"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-2xl border border-slate-100 bg-white p-5 text-center shadow-md"
              >
                <p className="text-2xl font-black text-blue-700 md:text-3xl">
                  {value}
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-500 md:text-sm">
                  {label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-slate-100 bg-white p-4 shadow-lg md:p-6">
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
                placeholder="Cari nama event atau kategori..."
                aria-label="Cari portofolio"
                className="h-14 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    activeCategory === category
                      ? "bg-blue-700 text-white shadow-md"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {filteredItems.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item, index) => (
                <article
                  key={item.videoId}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <a
                    href={`https://www.youtube.com/watch?v=${item.videoId}`}
                    target="_blank"
                    rel="noreferrer"
                    className="relative block aspect-video overflow-hidden bg-slate-900"
                    aria-label={`Tonton ${item.title}`}
                  >
                    <img
                      src={`https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-black text-blue-800 shadow-sm">
                      {item.category}
                    </span>
                    <span className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-700 text-white shadow-lg transition group-hover:scale-110">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="ml-0.5 h-5 w-5"
                        aria-hidden="true"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </a>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                        Project {String(index + 1).padStart(2, "0")}
                      </p>
                      <p className="text-xs font-semibold text-slate-400">
                        {item.date}
                      </p>
                    </div>
                    <h2 className="mt-3 text-lg font-black leading-snug text-slate-900">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-500">
                      {item.description}
                    </p>
                    <a
                      href={`https://www.youtube.com/watch?v=${item.videoId}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-black text-blue-700"
                    >
                      Tonton Dokumentasi
                      <span aria-hidden="true">→</span>
                    </a>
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
                Portofolio tidak ditemukan
              </h2>
              <p className="mt-2 text-slate-500">
                Coba kata kunci atau kategori yang berbeda.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-full bg-blue-700 px-5 py-2.5 text-sm font-bold text-white"
              >
                Reset Pencarian
              </button>
            </div>
          )}

          <div className="mt-12 overflow-hidden rounded-3xl bg-linear-to-r from-blue-950 to-blue-600 px-6 py-10 text-center text-white md:px-12">
            <h2 className="text-2xl font-black md:text-3xl">
              Rencanakan Liputan Event Anda
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-blue-100 md:text-base">
              VIANS MEDIA siap mendukung acara Anda melalui live streaming,
              dokumentasi foto, video produksi, dan pengelolaan konten digital.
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
