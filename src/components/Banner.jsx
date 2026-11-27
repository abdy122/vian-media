import Achievments from "./Achievments";
import { Link } from "react-router-dom";
export default function Banner() {
  return (
    <>
      <section className=" flex flex-col items-left px-4 py-28 bg-white text-black text-left gap-8 font-custom-sora md:flex-col md:justify-center md:gap-x-28 md:py-24 md:px-24">
        <p>(01) The Studio</p>
        <div className="md:flex md:gap-24 ">
          <h2 className="text-4xl md:text-6xl">
            Kreativitas yang Terstruktur dan Terjaga
            <span className="text-blue-400">Kualitasnya</span>
          </h2>
          <div className="md:flex md:flex-col md:gap-4 md:text-[1.5rem]">
            <p className="sora-regular md:w-[40ch] my-6">
              Sejak 2024, kami telah membantu lebih dari 80+ klien sebagai media
              partner untuk menunjang keberlangsungan event ataupun acara
              sehingga dapat berlangsung dengan baik.
            </p>
            <Link
              to="/Profil"
              className="font-custom-sora gap-4 font-bold flex hover:gap-8 duration-300 transition-all ease-in-out"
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
