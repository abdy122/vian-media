import sonyPMW from "../assets/image/sony pmw.jpg";
import Mtrack from "../assets/image/maudio.jpg";
import ligthing from "../assets/image/gordox.jpg";
import asus from "../assets/image/asustuf.jpg";
import { useNavigate } from "react-router-dom";
export default function Peralatan() {
  const navigate = useNavigate();

  return (
    <section className=" p-8 flex flex-col gap-4 md:w-[92%] items-center mx-auto">
      <h1 className="font-poppins text-3xl font-extrabold text-center">
        Peralatan Yang digunakan
      </h1>

      <div className="flex flex-col gap-8 md:flex-row">
        {/* EQUIPMENT CARD 1 */}
        <div className=" font-poppins flex flex-col items-center gap-2 shadow-2xl w-fit h-fit rounded-2xl">
          <div className="w-full h-[270px] border-b-[1px]">
            <img src={sonyPMW} className=" w-50% h-[220px] mx-auto mt-12" />
          </div>
          <div className="p-4">
            <h2 className="text-[1.5rem] font-bold">Kamera 4K Profesional</h2>
            <p>
              Kamera resolusi tinggi dengan lensa premium untuk hasil gambar
              yang tajam dan jernih.
            </p>
            <div className="flex justify-between text-blue-400 font=bold">
              <p>Sony PMW 200</p>
              <p>4K HDR</p>
            </div>
          </div>
        </div>

        {/* EQUIPMENT CARD 2 */}
        <div className=" font-poppins flex flex-col items-center gap-2 shadow-2xl w-fit h-fit rounded-2xl ">
          <div className="w-full h-[50%] border-b-[1px] bg-[#fdba15]">
            <img
              src={Mtrack}
              className="overflow-hidden  w-full h-[220px] mt-12"
            />
          </div>
          <div className="p-4">
            <h2 className="text-[1.5rem] font-bold">Audio Recording Kit</h2>
            <p>
              Set perekam audio profesional untuk kualitas suara yang jernih
              tanpa noise.
            </p>
            <div className="flex justify-between text-blue-400 font=bold">
              <p>MTRACK DUO Soundcard</p>
            </div>
          </div>
        </div>

        {/* EQUIPMENT CARD 3 */}
        <div className=" font-poppins flex flex-col items-center gap-2 shadow-2xl w-fit h-fit rounded-2xl">
          <div className="w-full h-[270px] border-b-[1px]">
            <img
              src={ligthing}
              className="overflow-hidden  w-50% mx-auto h-[220px] mt-12"
            />
          </div>
          <div className="p-4">
            <h2 className="text-[1.5rem] font-bold">Lighting Setup</h2>
            <p>
              Peralatan lighting profesional untuk pencahayaan yang sempurna
              dalam berbagai kondisi.
            </p>
            <div className="flex justify-between text-blue-400 font=bold">
              <p>Godox Studio</p>
              <p>with Lighting Stand</p>
            </div>
          </div>
        </div>

        {/* EQUIPMENT CARD 4 */}
        <div className=" font-poppins flex flex-col items-center gap-2 shadow-2xl w-fit h-fit rounded-2xl">
          <div className="w-full h-[50%] border-b-[1px] mt-[3.2rem]">
            <img
              src={asus}
              className="overflow-hidden  w-30% h-[150px] mx-auto mt-12 mb-4"
            />
          </div>
          <div className="p-4">
            <h2 className="text-[1.5rem] font-bold">Workstation Editing</h2>
            <p>
              Workstation khusus editing dengan spesifikasi tinggi untuk proses
              pascaproduksi.
            </p>
            <div className="flex justify-between text-blue-400 font=bold">
              <p>Asus Tuf</p>
              <p>Ryzen 7 8GB RAM</p>
            </div>
          </div>
        </div>
      </div>
      <button
        onClick={() => navigate("/Peralatan")}
        className="p-4 text-black font-bold border-2 border-blue-400 rounded-[40px] w-[80%] hover:bg-[#1e76c3] hover:text-white md:w-[15%] text-[1.3rem]"
      >
        Selengkapnya
      </button>
    </section>
  );
}
