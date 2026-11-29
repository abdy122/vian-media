import Achievments from "./Achievments";
import LogoVians from "../assets/icon/LOGO.png";
import { Link } from "react-router-dom";
export default function Banner() {
  return (
    <>
      <section className="px-6 py-12 bg-black text-white font-custom-sora md:px-12 md:py-16 lg:px-24 lg:py-24">
        <div className="flex flex-col md:flex-row items-center text-center md:text-left md:justify-between md:gap-10 lg:gap-24">
          <img
            src={LogoVians}
            alt="logo-viansmedia"
            className="w-[200px] md:w-[280px] lg:w-[370px] shrink-0"
          />
          <div className="flex flex-col gap-4 md:text-[1.5rem] items-center md:items-start mt-8 md:mt-0">
            <p className="sora-regular w-[32ch] md:w-[36ch] lg:w-[40ch] text-[1.2rem] italic md:text-[1.3rem] lg:text-[1.4rem]">
              "Vians Media adalah rumah produksi berbasis di Kupang, NTT, yang
              bergerak di bidang jasa live streaming, video kreatif, dan
              pengembangan konten. Kami bukan sekadar penyedia jasa, tapi rekan
              kreatif yang ingin tumbuh bersama melalui karya berkualitas dengan
              proses yang profesional."
            </p>
            <Link
              to="/Profil"
              className="font-custom-sora gap-4 font-extrabold flex hover:gap-8 hover:text-blue-400 duration-300 transition-all ease-in-out"
            >
              Tentang Vians Media <span> →</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
