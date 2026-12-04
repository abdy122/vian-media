import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../src/components/Footer";
import Header from "../src/components/Header";

const portfolioItems = [
  {
    title: "Maranatha Cup 2026",
    category: "Olahraga",
    date: "11—12 November 2026",
    description:
      "Liputan turnamen futsal Maranatha Cup 2026, mencakup babak 16 besar hingga pertandingan final beserta dokumentasi momen utama.",
    videoId: "HLvNOXBNQPg",
  },
  {
    title: "Pernikahan Jemy & Vhany",
    category: "Pernikahan",
    date: "6—7 November 2026",
    description:
      "Dokumentasi pernikahan Jemy dan Vhany, mencakup rangkaian pemberkatan nikah dan resepsi dalam satu karya portofolio.",
    videoId: "wdKTdMYTUYQ",
  },
  {
    title: "Pelantikan DPD PAPPRI NTT 2025—2030",
    category: "Organisasi",
    date: "5 November 2026",
    description:
      "Liputan pelantikan dan pengukuhan Dewan Pengurus Daerah PAPPRI NTT periode 2025—2030.",
    videoId: "uZYbA6Z-VNM",
  },
  {
    title: "Final 24 Musik Festival 2026",
    category: "Musik",
    date: "30 Oktober 2026",
    description:
      "Dokumentasi final 24 Musik Festival 2026, menangkap penampilan, suasana panggung, dan antusiasme penonton.",
    videoId: "qbyAFIjD3I0",
  },
  {
    title: "Diray Cup 10 — PlayStation Tournament",
    category: "Komunitas",
    date: "24—25 Oktober 2026",
    description:
      "Liputan turnamen PlayStation Diray Cup 10 selama dua hari, mencakup pertandingan, aktivitas peserta, dan momen kompetisi.",
    videoId: "F__3GI5CcbY",
  },
  {
    title: "SLB Negeri Pembina Kupang",
    category: "Pendidikan",
    date: "23 Oktober 2026",
    description:
      "Produksi dokumentasi kegiatan dan profil SLB Negeri Pembina Kupang sebagai bentuk liputan pendidikan di Kupang.",
    videoId: "nqr9TCZJaDU",
  },
  {
    title: "Diskusi Publik: Free Trade Zone RI—Timor Leste",
    category: "Komunitas",
    date: "14 September 2026",
    description:
      "Liputan diskusi publik mengenai peluang dan tantangan Free Trade Zone antara Indonesia dan Timor Leste.",
    videoId: "kwSrndtWuAw",
  },
  {
    title: "Diamond Fight Sport Vol. 4",
    category: "Olahraga",
    date: "Agustus 2026",
    description:
      "Liputan menyeluruh Diamond Fight Sport Vol. 4, mencakup face-to-face atlet, program Diamond Go to School, dan rangkaian persiapan pertandingan.",
    videoId: "UdOjppHj4zE",
  },
  {
    title: "Ulang Tahun Pertama VIANS MEDIA",
    category: "Organisasi",
    date: "5 Juli 2026",
    description:
      "Konten spesial yang merefleksikan perjalanan satu tahun VIANS MEDIA dalam membangun karya dan kolaborasi kreatif.",
    videoId: "O3yfRRkw47w",
  },
  {
    title: "Sesawi Heritage Festival 2025",
    category: "Festival",
    date: "5—7 September 2025",
    description:
      "Liputan tiga hari Sesawi Heritage Festival 2025 yang menampilkan budaya, komunitas, pertunjukan, dan kegiatan festival.",
    videoId: "Gj5GQGCJk4Q",
  },
  {
    title: "Pernikahan Novi & Mon",
    category: "Pernikahan",
    date: "11 Oktober 2025",
    description:
      "Produksi dokumentasi pernikahan Novi dan Mon melalui konsep Morning Express dengan dokumentasi momen penting.",
    videoId: "QDiQOEfj3b0",
  },
  {
    title: "Diamond Fight Sport Vol. 3",
    category: "Olahraga",
    date: "11 November 2025",
    description:
      "Highlight pertarungan Karin versus Elis dalam ajang Diamond Fight Sport Vol. 3.",
    videoId: "YkEjccmtaq8",
  },
  {
    title: "Behind the Scene: Jarak Berbeda The Series",
    category: "Produksi",
    date: "14 Juni 2024",
    description:
      "Dokumentasi proses produksi dan aktivitas behind-the-scene pembuatan Jarak Berbeda The Series.",
    videoId: "31kRpaJULlc",
  },
];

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
        <section className="relative overflow-hidden bg-linear-to-br from-slate-950 via-blue-950 to-blue-700 px-6 py-16 text-white md:py-24">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />
          <div className="absolute -bottom-24 left-10 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="relative mx-auto max-w-6xl text-center">
            <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold tracking-wide">
              Selected Projects
            </span>
            <h1 className="text-4xl font-poppins font-black md:text-6xl">
              Portofolio & Liputan Event
            </h1>
            <p className="mx-auto mt-5 max-w-3xl text-base text-blue-100 md:text-lg">
              Dokumentasi karya VIANS MEDIA dari liputan YouTube dan aktivitas
              Instagram dalam bidang olahraga, musik, organisasi, pendidikan,
              festival, serta acara spesial.
            </p>
          </div>
        </section>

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
