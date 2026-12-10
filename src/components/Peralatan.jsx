import sonyPMW from "../assets/image/sony pmw.jpg";
import Mtrack from "../assets/image/maudio.jpg";
import ligthing from "../assets/image/gordox.jpg";
import asus from "../assets/image/asustuf.jpg";
import Button from "./ui/Button";

function EquipmentCard({ id, image, title, desc, name, spec }) {
  return (
    <div
      className={`font-poppins flex flex-col items-center gap-2 shadow-2xl w-full h-full rounded-2xl overflow-hidden `}
    >
      <img
        src={image}
        className={`h-[220px] mx-auto mt-8 md:mt-12 ${
          id === 2
            ? "w-full max-w-none object-cover"
            : "w-[80%] max-w-[220px] object-contain"
        }`}
      />
      <div className="p-4 flex flex-col gap-4">
        <h2 className="text-[1.5rem] font-bold">{title}</h2>
        <p className="font-semibold text-gray-500 text-xl">{desc}</p>
        <div className="flex justify-between text-blue-400 font-bold">
          <p>{name}</p>
          <p>{spec}</p>
        </div>
      </div>
    </div>
  );
}

export default function Peralatan() {
  const card = [
    {
      id: 1,
      image: sonyPMW,
      title: "Kamera 4K Profesional",
      description:
        "Kamera resolusi tinggi dengan lensa premium untuk hasil gambar yang tajam dan jernih.",
      name: "Sony PMW 200",
      spesifications: "4K HDR",
    },
    {
      id: 2,
      image: Mtrack,
      title: "Audio Recording Kit",
      description:
        "Set perekam audio profesional untuk kualitas suara yang jernih tanpa noise.",
      name: "MTRACK DUO Soundcard",
      spesifications: "",
    },
    {
      id: 3,
      image: ligthing,
      title: "Lighting Setup",
      description:
        "Peralatan lighting profesional untuk pencahayaan yang sempurna dalam berbagai kondisi.",
      name: "Godox Studio",
      spesifications: "with Lighting Stand",
    },
    {
      id: 4,
      image: asus,
      title: "Workstation Editing",
      description:
        "Workstation khusus editing dengan spesifikasi tinggi untuk proses pascaproduksi.",
      name: "Asus Tuf",
      spesifications: "Ryzen 7 8GB RAM",
    },
  ];
  return (
    <section className="p-6 md:p-8 flex flex-col gap-6 md:w-[92%] items-center mx-auto">
      <h1 className="font-poppins text-3xl md:text-4xl font-extrabold text-center">
        Peralatan Yang digunakan
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full items-stretch">
        {card.map((equipment) => (
          <EquipmentCard
            key={equipment.id}
            id={equipment.id}
            image={equipment.image}
            title={equipment.title}
            desc={equipment.description}
            name={equipment.name}
            spec={equipment.spesifications}
          />
        ))}
      </div>
      <Button link="/Peralatan" name="Selengkapnya" />
    </section>
  );
}
