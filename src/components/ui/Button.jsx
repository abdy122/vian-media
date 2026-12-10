import { useNavigate } from "react-router-dom";
import Arrow from "../../assets/icon/arrow-up-right-duotone-svgrepo-com.svg";

export default function Button({ link, name, type }) {
  const navigate = useNavigate();
  const isSubmitButton =
    name === "Kirim Pesan Sekarang" || name === "Kirim Permintaan Booking";

  return (
    <button
      type={type}
      onClick={() => navigate(link)}
      className={`group px-4 ${
        name === "Selengkapnya"
          ? "bg-none p-4 text-black font-bold border-2 border-blue-400 rounded-[40px] w-[80%] sm:w-[40%] md:w-[35%] lg:w-[15%] hover:bg-[#1e76c3] hover:text-white text-[1.2rem] md:text-[1.3rem]"
          : isSubmitButton
          ? "mt-5 h-12 w-full flex items-center justify-center rounded-xl bg-blue-700 text-sm font-black text-white shadow-lg shadow-blue-700/20"
          : "bg-[#1e76c3] text-amber-50 font-custom-poppins font-bold w-full md:w-fit rounded-[25px] mb-4 py-[0.8rem]"
      } z-10`}
    >
      <span className="flex justify-center items-center gap-2">
        {name}
        {!isSubmitButton && (
          <img
            src={Arrow}
            width={24}
            alt=""
            aria-hidden="true"
            className={`${
              name === "Selengkapnya"
                ? "invert-100 group-hover:invert-0"
                : "invert-0"
            }`}
          />
        )}
      </span>
    </button>
  );
}
