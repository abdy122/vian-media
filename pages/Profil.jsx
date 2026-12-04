import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../src/components/Footer";
import Header from "../src/components/Header";

import founder1 from "../src/assets/image/vicky.jpg";
import founder2 from "../src/assets/image/vicky1.jpg";
import founder3 from "../src/assets/image/vicky2.jpg";
import founder4 from "../src/assets/image/vicky3.jpg";
import founder5 from "../src/assets/image/vicky4.jpg";
import founder6 from "../src/assets/image/vicky5.jpg";
import founder7 from "../src/assets/image/vicky6.jpg";
import founder8 from "../src/assets/image/vicky7.jpg";

const missions = [
  "Menyediakan layanan media profesional dalam bidang live streaming, video produksi, fotografi, dan konten digital.",
  "Menjadi mitra kreatif yang kolaboratif, terbuka untuk ide baru, dan kerja sama lintas komunitas.",
  "Mendorong pertumbuhan talenta kreatif muda di NTT dengan membuka ruang pelatihan dan praktik langsung.",
  "Mengintegrasikan nilai estetika dan pesan positif dalam setiap produksi media.",
];

const founderPhotos = [
  founder1,
  founder2,
  founder3,
  founder4,
  founder5,
  founder6,
  founder7,
  founder8,
];

export default function Profil() {
  const [activePhoto, setActivePhoto] = useState(0);
  const navigate = useNavigate();

  const nextPhoto = () => {
    setActivePhoto((current) => (current + 1) % founderPhotos.length);
  };

  const previousPhoto = () => {
    setActivePhoto(
      (current) => (current - 1 + founderPhotos.length) % founderPhotos.length,
    );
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
              Tentang Kami
            </span>
            <h1 className="text-4xl font-poppins font-black md:text-6xl">
              Profil VIANS MEDIA
            </h1>
            <p className="mx-auto mt-5 max-w-3xl text-base text-blue-100 md:text-lg">
              Kenali perjalanan, visi, misi, dan founder yang membangun ruang
              kreatif media profesional di Kupang, Nusa Tenggara Timur.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-16">
          <article className="grid overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-lg lg:grid-cols-[1fr_280px]">
            <div className="p-6 md:p-10">
              <span className="text-xs font-black uppercase tracking-[0.25em] text-blue-700">
                Who We Are
              </span>
              <h2 className="mt-3 text-3xl font-black text-slate-900 md:text-4xl">
                Tentang VIANS MEDIA
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-600 md:text-lg">
                VIANS MEDIA adalah rumah produksi berbasis di Kupang, NTT, yang
                bergerak di bidang jasa live streaming, video kreatif, dan
                pengembangan konten.
              </p>
              <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600 md:text-lg">
                Kami bukan sekadar penyedia jasa, tetapi rekan kreatif yang
                ingin tumbuh bersama melalui karya berkualitas dengan proses
                yang profesional.
              </p>
            </div>
            <div className="flex min-h-52 items-center justify-center bg-linear-to-br from-blue-950 to-blue-600 p-8 text-white">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                className="h-28 w-28 opacity-90"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="15" height="14" rx="2" />
                <path d="m18 10 3-2v8l-3-2" />
                <circle cx="10.5" cy="12" r="3" />
              </svg>
            </div>
          </article>

          <article className="relative mt-6 overflow-hidden rounded-3xl bg-linear-to-r from-blue-950 to-blue-700 p-6 text-white shadow-lg md:p-10">
            <div className="absolute right-0 top-0 h-40 w-40 translate-x-12 -translate-y-12 rounded-full border-20 border-white/5" />
            <div className="relative max-w-4xl">
              <span className="text-xs font-black uppercase tracking-[0.25em] text-blue-200">
                Our Vision
              </span>
              <h2 className="mt-3 text-3xl font-black md:text-4xl">
                Visi VIANS MEDIA
              </h2>
              <blockquote className="mt-5 border-l-4 border-white/50 pl-5 text-lg leading-8 font-semibold md:text-2xl md:leading-10">
                “Menjadi ruang kreatif terdepan di Nusa Tenggara Timur yang
                menghasilkan karya media berkualitas, bermakna, dan berdampak
                secara lokal maupun nasional.”
              </blockquote>
            </div>
          </article>

          <section className="mt-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-lg md:p-10">
            <div className="text-center">
              <span className="text-xs font-black uppercase tracking-[0.25em] text-blue-700">
                What We Believe
              </span>
              <h2 className="mt-3 text-3xl font-black text-slate-900 md:text-4xl">
                Misi VIANS MEDIA
              </h2>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {missions.map((mission, index) => (
                <article
                  key={mission}
                  className="group flex gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-5 transition duration-300 hover:border-blue-200 hover:bg-blue-50"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-sm font-black text-white shadow-md shadow-blue-700/20">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <p className="text-sm leading-7 text-slate-700 md:text-base">
                    {mission}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-10 grid overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-lg lg:grid-cols-[420px_1fr]">
            <div className="relative min-h-105 overflow-hidden bg-slate-900">
              <img
                key={activePhoto}
                src={founderPhotos[activePhoto]}
                alt="Viky Amartya Nakmofa"
                className="h-full min-h-105 w-full object-cover"
              />

              <button
                type="button"
                onClick={previousPhoto}
                aria-label="Foto sebelumnya"
                className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-slate-900 shadow-lg"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={nextPhoto}
                aria-label="Foto berikutnya"
                className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-slate-900 shadow-lg"
              >
                ›
              </button>

              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                {founderPhotos.map((photo, index) => (
                  <button
                    key={photo}
                    type="button"
                    aria-label={`Tampilkan foto ${index + 1}`}
                    onClick={() => setActivePhoto(index)}
                    className={`h-2 rounded-full transition-all ${index === activePhoto ? "w-6 bg-white" : "w-2 bg-white/50"}`}
                  />
                ))}
              </div>
            </div>

            <article className="p-6 md:p-10">
              <span className="text-xs font-black uppercase tracking-[0.25em] text-blue-700">
                Our Founder
              </span>
              <h2 className="mt-3 text-3xl font-black text-slate-900">
                Kenali Founder Kami
              </h2>
              <h3 className="mt-2 text-xl font-bold text-blue-700">
                Viky Amartya Nakmofa
              </h3>

              <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600 md:text-base">
                <p>
                  Viky Amartya Nakmofa adalah lulusan D3 Broadcasting dari
                  Politeknik Negeri Media Kreatif Jakarta yang memiliki
                  ketertarikan kuat dalam dunia kreatif. Ia menekuni
                  penyutradaraan, editing video, dan manajemen produksi sejak
                  masa kuliah.
                </p>
                <p>
                  Viky pernah bekerja dan magang di dua media nasional, Sea
                  Today sebagai video editor serta Kompas.com sebagai operator
                  live streaming.
                </p>
                <p>
                  Saat kembali ke Kupang, Nusa Tenggara Timur, ia membangun
                  semangat untuk menghadirkan media lokal yang profesional
                  sekaligus dekat dengan budaya dan cerita masyarakat. Semangat
                  tersebut mendorongnya mendirikan VIANS MEDIA sebagai ruang
                  kolaborasi bagi talenta muda daerah.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate("/Kontak")}
                  className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white"
                >
                  Hubungi Kami
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/Layanan")}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700"
                >
                  Lihat Layanan
                </button>
              </div>
            </article>
          </section>
        </section>
      </main>

      <Footer />
    </>
  );
}
