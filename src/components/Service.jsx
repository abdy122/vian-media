import { useNavigate } from "react-router-dom";
import ArrowTop from "../assets/icon/arrow-up-right-duotone-svgrepo-com.svg";
import ServiceCard from "./ui/ServiceCard";

export default function Service() {
  const navigate = useNavigate();

  const card = [
    {
      num: 1,
      arrow: ArrowTop,
      type: "Produksi Video",
      desc: "Layanan produksi video profesional untuk iklan, konten digital, dokumentasi, dan kebutuhan lainnya.",
    },
    {
      num: 2,
      arrow: ArrowTop,
      type: "Live Streaming",
      desc: "Solusi live streaming berkualitas tinggi untuk event, webinar, konser, dan acara lainnya.",
    },
    {
      num: 3,
      arrow: ArrowTop,
      type: "Feedpage",
      desc: "Manajemen konten media sosial profesional untuk meningkatkan engagement audiens Anda.",
    },
    {
      num: 4,
      arrow: ArrowTop,
      type: "Editing",
      desc: "Layanan editing video dan audio profesional untuk hasil yang memukau dan berkualitas tinggi.",
    },
  ];
  return (
    <section className="flex flex-col gap-6 items-center py-8 ">
      <h1 className="text-[2.5rem] font-extrabold font-Poppins ">Layanan</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-[90%] mx-auto items-stretch gap-6">
        {card.map((service) => (
          <ServiceCard
            key={service.num}
            cardNumber={service.num}
            arrowIcon={service.arrow}
            serviceType={service.type}
            serviceDesc={service.desc}
          />
        ))}
      </div>
      <button
        onClick={() => navigate("/Layanan")}
        className="p-4 text-black font-bold border-2 border-blue-400 rounded-[40px] w-[80%] sm:w-[40%] md:w-[35%] lg:w-[15%] hover:bg-[#1e76c3] hover:text-white text-[1.2rem] md:text-[1.3rem]"
      >
        Selengkapnya
      </button>
    </section>
  );
}
