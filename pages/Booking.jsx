import Header from "../src/components/Header";
import Footer from "../src/components/Footer";

export default function Booking() {
  return (
    <>
      <Header />

      <p className="text-center mt-12 md:mt-16 px-6 md:px-8 mb-0 text-xl md:text-2xl md:w-[55ch] lg:w-[45ch] mx-auto font-poppins font-extrabold">
        Isi formulir di bawah ini untuk memesan layanan kami. Kami akan
        menghubungi Anda dalam 1x24 jam untuk konfirmasi booking.
      </p>
      <main className="bg-white p-6 md:p-8 w-full font-poppins">
        <div className="w-full md:w-[85%] lg:w-[50%] mx-auto flex flex-col [&_input]:border [&_input]:px-3 [&_input]:mb-4 shadow-2xl px-6 md:px-8 py-8 [&_input]:rounded-[10px] [&_label]:font-bold">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 md:w-full lg:w-[95%] lg:mx-auto">
            <div>
              <label htmlFor="name">
                Nama Lengkap <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                className="w-[90%] h-10"
                placeholder="Contoh: Vicky Nakmofa"
              />
            </div>
            <div>
              <label htmlFor="email">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                className="w-[90%] h-10"
                placeholder="Contoh@gmail.com"
              />
            </div>
            <div>
              <label htmlFor="telp">
                Nomor Telepon <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                className="w-[90%] h-10"
                placeholder="Contoh: 081234567890"
              />
            </div>
            <div>
              <label htmlFor="paket-select">
                Paket Layanan<span className="text-red-500">*</span>
              </label>
              <select
                name="paket-select"
                required
                className="w-[90%] border h-10 mb-4 rounded-[10px]"
              >
                <option value="">Pilih layanan yang diinginkan</option>
                <option value="livestreaming">Live Streaming</option>
                <option value="video">Video Dokumentasi</option>
                <option value="fotografi">Fotografi</option>
                <option value="produksi">Produksi Konten/Podcast/Series</option>
                <option value="kombo">Paket Kombo</option>
                <option value="bundling">Paket Bundling</option>
              </select>
            </div>
            <div>
              <label htmlFor="date">
                Tanggal Booking <span className="text-red-500">*</span>
              </label>
              <input type="date" required className="w-[90%] h-10" />
            </div>
            <div>
              <label htmlFor="time">
                Waktu Booking <span className="text-red-500">*</span>
              </label>
              <input type="time" required className="w-[90%] h-10" />
            </div>
          </div>
          <div className="md:mx-auto w-full md:w-[95%] lg:w-[70%]">
            <label htmlFor="detail">Detail Kebutuhan</label>
            <textarea
              className="border w-[90%] px-2 h-50 mb-4 rounded-[10px] "
              name="detail"
              placeholder="Deskripsikan kebutuhan secara detail (Tujuan, durasi, lokasi, dll"
            ></textarea>
            <button className="font-bold w-[90%] bg-blue-400 py-2 rounded-2xl text-white h-10">
              Booking Sekarang
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
