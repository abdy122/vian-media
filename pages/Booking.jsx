import { useState } from "react";
import { useLocation } from "react-router-dom";
import Header from "../src/components/Header";
import Footer from "../src/components/Footer";
import Label from "../src/components/ui/Label";
import Input from "../src/components/ui/Input";
import BackgroundTitle from "../src/components/ui/BackgroundTitle";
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
        <BackgroundTitle
          coTitle="Booking Produksi"
          mainTitle="Booking Sekarang"
          desc="Lengkapi kebutuhan Anda dan tim kami akan menghubungi Anda dalam
              waktu 1x24 jam."
        />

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
                  <Label labelName="Nama Lengkap" htmlFor="booking-name" />
                  <Input
                    id="booking-name"
                    name="name"
                    type="text"
                    placeholder="Contoh: Vicky Nakmofa"
                  />
                </div>
                <div>
                  <Label labelName="Email" htmlFor="booking-email" />
                  <Input
                    id="booking-email"
                    name="email"
                    type="email"
                    placeholder="nama@email.com"
                  />
                </div>
                <div>
                  <Label labelName="No Telepon" htmlFor="booking-phone" />
                  <Input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="Contoh: 081234567890"
                  />
                </div>
                <div>
                  <Label labelName="Paket Layanan" htmlFor="booking-service" />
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
                  <Label labelName="Tanggal Booking" htmlFor="booking-date" />
                  <Input id="booking-date" name="date" type="date" />
                </div>
                <div>
                  <Label labelName="Waktu Booking" htmlFor="booking-date" />
                  <Input id="booking-time" name="time" type="time" />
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
                className="mt-5 h-12 w-full rounded-xl bg-blue-700 text-sm font-black text-white shadow-lg shadow-blue-700/20 flex items-center justify-center"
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
