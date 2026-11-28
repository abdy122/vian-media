import { useNavigate } from "react-router-dom";
import ArrowTop from "../assets/icon/arrow-up-right-duotone-svgrepo-com.svg";

export default function Service() {
  const navigate = useNavigate();

  return (
    <section className="flex flex-col gap-6 items-center py-8 ">
      <h1 className="text-[2.5rem] font-extrabold font-Poppins ">Layanan</h1>
      <div className="flex flex-col w-full items-center gap-6 md:flex-row md:w-[90%] ">
        <div className="service-card group">
          <div className="flex justify-between">
            <p className="text-red-500">(01)</p>
            <img
              src={ArrowTop}
              className="w-8 invert-100 group-hover:invert-0 "
            />
          </div>
          <div className="service-card-content">
            <h1>Produksi Video</h1>
            <p>
              Layanan produksi video profesional untuk iklan, konten digital,
              dokumentasi, dan kebutuhan lainnya.
            </p>
          </div>
        </div>
        <div className="service-card group">
          <div className="flex justify-between">
            <p className="text-red-500">(02)</p>
            <img
              src={ArrowTop}
              className="w-8 invert-100 group-hover:invert-0 "
            />
          </div>
          <div className="service-card-content">
            <h1>Live Streaming</h1>
            <p>
              Solusi live streaming berkualitas tinggi untuk event, webinar,
              konser, dan acara lainnya.
            </p>
          </div>
        </div>
        <div className="service-card group">
          <div className="flex justify-between">
            <p className="text-red-500">(01)</p>
            <img
              src={ArrowTop}
              className="w-8 invert-100 group-hover:invert-0 "
            />
          </div>
          <div className="service-card-content">
            <h1>Feedpage</h1>
            <p>
              Manajemen konten media sosial profesional untuk meningkatkan
              engagement audiens Anda.
            </p>
          </div>
        </div>
        <div className="service-card group">
          <div className="flex justify-between">
            <p className="text-red-500">(01)</p>
            <img
              src={ArrowTop}
              className="w-8 invert-100 group-hover:invert-0 "
            />
          </div>
          <div className="service-card-content">
            <h1>Editing </h1>
            <p>
              Layanan editing video dan audio profesional untuk hasil yang
              memukau dan berkualitas tinggi.
            </p>
          </div>
        </div>
      </div>
      <button
        onClick={() => navigate("/Layanan")}
        className="p-4 text-black font-bold border-2 border-blue-400 rounded-[40px] w-[80%] hover:bg-[#1e76c3] hover:text-white md:w-[15%] text-[1.3rem]"
      >
        Selengkapnya
      </button>
    </section>
  );
}
