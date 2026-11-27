import Header from "../src/components/Header";
import Footer from "../src/components/Footer";

export default function Booking() {
  return (
    <>
      <Header />

      <p className="text-center mt-16 px-8 mb-0 text-2xl md:w-[45ch] mx-auto font-poppins font-extrabold">
        Isi formulir di bawah ini untuk memesan layanan kami. Kami akan
        menghubungi Anda dalam 1x24 jam untuk konfirmasi booking.
      </p>
      <main className="bg-white p-8 w-full font-poppins">
        <div className="w-[100%] flex flex-col [&_input]:border-[1px] [&_input]:border-[1px] [&_input]:px-2 [&_input]:mb-4 shadow-2xl pl-8 py-8 [&_input]:rounded-[10px] md:w-[50%] md:mx-auto [&_label]:font-bold ">
          <div className="md:grid md:grid-cols-2 md:mx-auto md:w-[95%]  ">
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
                className="w-[90%] border-[1px] h-10 mb-4 rounded-[10px]"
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
          <div className="md:mx-auto md:w-[70%]">
            <label htmlFor="detail">Detail Kebutuhan</label>
            <textarea
              className="border-[1px] w-[90%] px-2 h-[200px] mb-4 rounded-[10px] "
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
