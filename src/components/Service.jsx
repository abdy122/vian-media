import { useNavigate } from "react-router-dom";

export default function Service() {
  const navigate = useNavigate();
  return (
    <section className="flex flex-col gap-6 items-center py-8 ">
      <h1 className="text-[2.5rem] font-bold font-custom-sora ">
        Katong Pu Layanan
      </h1>
      <div className="flex flex-col w-full items-center gap-6 md:flex-row md:w-[90%] ">
        <div className="service-card">
          <h1>Produksi Video</h1>
          <p>
            Layanan produksi video profesional untuk iklan, konten digital,
            dokumentasi, dan kebutuhan lainnya.
          </p>
        </div>
        <div className="service-card">
          <h1>Live Streaming</h1>
          <p>
            Solusi live streaming berkualitas tinggi untuk event, webinar,
            konser, dan acara lainnya.
          </p>
        </div>
        <div className="service-card">
          <h1>Feedpage</h1>
          <p>
            Manajemen konten media sosial profesional untuk meningkatkan
            engagement audiens Anda.
          </p>
        </div>
        <div className="service-card bg-[url(assets/image/hero-image-1.jpg)] primary-dark-">
          <h1>Editing & Post Production</h1>
          <p>
            Layanan editing video dan audio profesional untuk hasil yang memukau
            dan berkualitas tinggi.
          </p>
        </div>
      </div>
      <button
        onClick={() => navigate("/Layanan")}
        className="py-[0.5rem] px-8 bg-blue-400 text-white font-bold"
      >
        Selengkapnya
      </button>
    </section>
  );
}
