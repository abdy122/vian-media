import Arrow from "../assets/icon/arrow-up-right-duotone-svgrepo-com.svg";
import { useNavigate } from "react-router-dom";

export default function BookingBtn() {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate("/Booking")}
      className="py-[0.8rem] px-4 bg-[#1e76c3] text-amber-50 z-10 font-custom-poppins font-bold mt-4 w-full md:w-[fit-content] rounded-[25px] font-bold mb-4 lg:mx-auto"
    >
      <p className="flex justify-center gap-2">
        Booking Sekarang <img src={Arrow} width={24} />
      </p>
    </button>
  );
}
