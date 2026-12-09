import { useNavigate } from "react-router-dom";
import Arrow from "../../assets/icon/arrow-up-right-duotone-svgrepo-com.svg";

export default function Button({ link, name }) {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate(link)}
      className={`group py-[0.8rem] px-4 ${name === "Selengkapnya" ? "bg-none p-4 text-black font-bold border-2 border-blue-400 rounded-[40px] w-[80%] sm:w-[40%] md:w-[35%] lg:w-[15%] hover:bg-[#1e76c3] hover:text-white text-[1.2rem] md:text-[1.3rem] text-black" : "bg-[#1e76c3] text-amber-50"} z-10 font-custom-poppins font-bold w-full md:w-fit rounded-[25px] mb-4`}
    >
      <span className="flex justify-center items-center gap-2">
        {name}
        <img
          src={Arrow}
          width={24}
          alt=""
          aria-hidden="true"
          className={`${name === "Selengkapnya" ? "invert-100 group-hover:invert-0" : "invert-0"}`}
        />
      </span>
    </button>
  );
}
