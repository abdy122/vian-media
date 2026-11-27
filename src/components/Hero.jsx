import BookingBtn from "./BookingBtn";
import heroImage from "../assets/image/hero-image1.jpg";
import LogoPutih from "../assets/icon/Gemini_Generated_Image_l5tf2vl5tf2vl5tf.jpg";

export default function Hero() {
  return (
    <section className="hero-section bg-black w-full h-[820px] md:h-[875px] flex flex-col items-center px-4">
      <div className="md:ml-8 z-10 text-amber-50">
        <img
          src={LogoPutih}
          className="w-[100%] mx-auto mt-4 md:h-auto md:w-100ch "
        />
        <div className="md:flex md:justify-between ">
          <div className="md:flex md:flex-col md:justify-end">
            <h1 className=" font-[300] font-custom-sora uppercase md:w-[55ch] md:text-[1.5rem] w-full text-center md:text-left mt-6 md:mt-0 ">
              Vians Media adalah rumah produksi berbasis di Kupang, NTT, yang
              bergerak di bidang jasa live streaming, video kreatif, dan
              pengembangan konten. Kami bukan sekadar penyedia jasa, tapi rekan
              kreatif yang ingin tumbuh bersama melalui karya berkualitas dengan
              proses yang profesional.
            </h1>
            <div className="md:flex md:items-center md:gap-4 ">
              <BookingBtn />
              <a
                href="#"
                className="flex gap-2 mt-4 hover:gap-4 transition-all duration-300 w-fit "
              >
                Lihat Portofolio <span>→</span>
              </a>
            </div>
          </div>
          <div className="relative p-3 w-full max-w-lg md:max-w-none md:w-[40%] group mt-6">
            {/* Siku Kiri Atas */}
            <span className="absolute top-0 left-0 w-5 h-5 border-t border-l border-white/80 pointer-events-none transition-all duration-500 group-hover:w-8 group-hover:h-8"></span>

            {/* Siku Kanan Atas */}
            <span className="absolute top-0 right-0 w-5 h-5 border-t border-r border-white/80 pointer-events-none transition-all duration-500 group-hover:w-8 group-hover:h-8"></span>

            {/* Siku Kiri Bawah */}
            <span className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-white/80 pointer-events-none transition-all duration-500 group-hover:w-8 group-hover:h-8"></span>

            {/* Siku Kanan Bawah */}
            <span className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-white/80 pointer-events-none transition-all duration-500 group-hover:w-8 group-hover:h-8"></span>

            {/* Gambar Utama */}
            <div className="overflow-hidden">
              <img
                src={heroImage}
                alt="Vians Media Hero"
                className="w-full h-auto object-cover block md:w-[100%]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
