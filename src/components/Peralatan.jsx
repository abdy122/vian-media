import sonyPMW from "../assets/image/sony pmw.jpg";
import Mtrack from "../assets/image/maudio.jpg";
import ligthing from "../assets/image/gordox.jpg";
import asus from "../assets/image/asustuf.jpg";
import EquipmentCard from "./ui/EquipmentCard";
import { useNavigate } from "react-router-dom";
export default function Peralatan() {
  const navigate = useNavigate();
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
      <button
        onClick={() => navigate("/Peralatan")}
        className="p-4 text-black font-bold border-2 border-blue-400 rounded-[40px] w-[80%] sm:w-[40%] md:w-[35%] lg:w-[15%] hover:bg-[#1e76c3] hover:text-white text-[1.2rem] md:text-[1.3rem]"
      >
        Selengkapnya
      </button>
    </section>
  );
}
