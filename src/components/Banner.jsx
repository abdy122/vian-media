import Achievments from "./Achievments";
import LogoVians from "../assets/icon/LOGO.png";
import { Link } from "react-router-dom";
export default function Banner() {
  return (
    <>
      <section className="px-4 py-12 bg-black text-white font-custom-sora md:py-24 md:px-24 ">
        <div className="flex md:gap-24 flex-col md:flex-row items-center text-center ">
          <img src={LogoVians} alt="logo-viansmedia" className="w-[200px]" />
          <div className="flex flex-col gap-4 md:text-[1.5rem] items-center ">
            <p className="sora-regular md:w-[40ch] w-[32ch] text-[1.2rem] italic">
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
      <Achievments />
    </>
  );
}
