import ArrowTop from "../assets/icon/arrow-up-right-duotone-svgrepo-com.svg";
import Button from "./ui/Button";

function ServiceCard({ cardNumber, arrowIcon, serviceType, serviceDesc }) {
  return (
    <div className="service-card group">
      <div className="flex justify-between">
        <p className="text-red-500">({cardNumber})</p>
        <img src={arrowIcon} className="w-8 invert-100 group-hover:invert-0 " />
      </div>
      <div className="service-card-content">
        <h1>{serviceType}</h1>
        <p>{serviceDesc}</p>
      </div>
    </div>
  );
}

export default function Service() {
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
    <section className="flex flex-col gap-6 items-center py-8 px-8 ">
      <h1 className="text-[2.5rem] font-extrabold font-Poppins ">Layanan</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full mx-auto items-stretch gap-6 lg:w-[90%]">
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
      <Button link="/Layanan" name="Selengkapnya" />
    </section>
  );
}
