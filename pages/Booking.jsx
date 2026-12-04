import { useState } from "react";
import { useLocation } from "react-router-dom";
import Header from "../src/components/Header";
import Footer from "../src/components/Footer";

const serviceOptions = [
  "Live Streaming",
  "Video Dokumentasi",
  "Fotografi",
  "Fotografi Profesional",
  "Produksi Konten",
  "Produksi Konten / Podcast / Series",
  "Paket Kombo",
  "Paket Bundling",
  "Sewa Peralatan",
];

export default function Booking() {
  const location = useLocation();
  const selectedEquipment = location.state?.equipment;
  const selectedService = location.state?.service;
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Header />

      <main className="min-h-screen bg-slate-50 font-custom-poppins">
        <section className="relative overflow-hidden bg-linear-to-br from-slate-950 via-blue-950 to-blue-700 px-6 py-16 text-white md:py-20">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />
          <div className="relative mx-auto max-w-6xl text-center">
            <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold">
              Booking Produksi
            </span>
            <h1 className="text-4xl font-poppins font-black md:text-6xl">
              Booking Sekarang
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-blue-100 md:text-lg">
              Lengkapi kebutuhan Anda dan tim kami akan menghubungi Anda dalam
              waktu 1x24 jam.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-lg md:p-8"
            >
              {(selectedEquipment || selectedService) && (
                <div className="mb-6 rounded-xl border border-blue-100 bg-blue-50 px-5 py-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    {selectedEquipment
                      ? "Peralatan dipilih"
                      : "Layanan dipilih"}
                  </p>
                  <p className="mt-1 text-lg font-black text-slate-900">
                    {selectedEquipment || selectedService}
                  </p>
                </div>
              )}

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="mb-2 block text-sm font-bold text-slate-800"
                  >
                    Nama Lengkap <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="booking-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Contoh: Vicky Nakmofa"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-email"
                    className="mb-2 block text-sm font-bold text-slate-800"
                  >
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="booking-email"
                    name="email"
                    type="email"
                    required
                    placeholder="nama@email.com"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="mb-2 block text-sm font-bold text-slate-800"
                  >
                    Nomor Telepon <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="Contoh: 081234567890"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-service"
                    className="mb-2 block text-sm font-bold text-slate-800"
                  >
                    Paket Layanan <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="booking-service"
                    name="service"
                    required
                    defaultValue={
                      selectedEquipment
                        ? "Sewa Peralatan"
                        : selectedService || ""
                    }
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  >
                    <option value="" disabled>
                      Pilih layanan yang diinginkan
                    </option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="booking-date"
                    className="mb-2 block text-sm font-bold text-slate-800"
                  >
                    Tanggal Booking <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="booking-date"
                    name="date"
                    type="date"
                    required
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-time"
                    className="mb-2 block text-sm font-bold text-slate-800"
                  >
                    Waktu Booking <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="booking-time"
                    name="time"
                    type="time"
                    required
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
                </div>
              </div>

              {selectedEquipment && (
                <input
                  type="hidden"
                  name="equipment"
                  value={selectedEquipment}
                />
              )}
              {selectedService && (
                <input
                  type="hidden"
                  name="selectedService"
                  value={selectedService}
                />
              )}

              <div className="mt-5">
                <label
                  htmlFor="booking-detail"
                  className="mb-2 block text-sm font-bold text-slate-800"
                >
                  Detail Kebutuhan
                </label>
                <textarea
                  id="booking-detail"
                  name="detail"
                  rows="5"
                  defaultValue={
                    selectedEquipment
                      ? `Saya ingin menyewa ${selectedEquipment}.`
                      : selectedService
                        ? `Saya tertarik menggunakan layanan ${selectedService}.`
                        : ""
                  }
                  placeholder="Deskripsikan kebutuhan Anda: tujuan, durasi, lokasi, dan jumlah peserta."
                  className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </div>

              {submitted && (
                <div
                  className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700"
                  role="status"
                >
                  Permintaan booking berhasil dikirim. Kami akan menghubungi
                  Anda segera.
                </div>
              )}

              <button
                type="submit"
                className="mt-5 h-12 w-full rounded-xl bg-blue-700 text-sm font-black text-white shadow-lg shadow-blue-700/20"
              >
                Kirim Permintaan Booking
              </button>
            </form>

            <aside className="h-fit rounded-2xl bg-linear-to-br from-blue-950 to-blue-600 p-6 text-white shadow-lg">
              <h2 className="text-xl font-black">Informasi Booking</h2>
              <p className="mt-3 text-sm leading-relaxed text-blue-100">
                Pastikan data yang Anda masukkan aktif agar tim kami dapat
                menghubungi Anda.
              </p>
              <div className="mt-6 space-y-4 text-sm">
                <div className="border-t border-white/15 pt-4">
                  <p className="text-blue-200">Telepon</p>
                  <p className="mt-1 font-bold">0821 4615 0797</p>
                </div>
                <div className="border-t border-white/15 pt-4">
                  <p className="text-blue-200">Email</p>
                  <p className="mt-1 font-bold">viansmedia@gmail.com</p>
                </div>
                <div className="border-t border-white/15 pt-4">
                  <p className="text-blue-200">Jam Layanan</p>
                  <p className="mt-1 font-bold">Senin — Sabtu, 08.00 — 17.00</p>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
