import BookingBtn from "./BookingBtn";
import LogoPutih from "../assets/icon/LOGO.png";

export default function Hero() {
  return (
    <section className="hero-section flex flex-col px-4 justify-center items-center">
      <div className="flex flex-col z-10 text-white gap-4 md:mr-auto md:ml-16 mb-auto mt-40 md:my-auto ">
        <img
          src={LogoPutih}
          className="md:w-[250px] w-[230px] mx-auto md:mx-0"
        />
        <h1 className="text-4xl font-sora font-extrabold uppercase md:w-[22ch] md:text-[3rem] w-full text-center md:text-left  ">
          Selamat Datang di Website Resmi Vians Media Kupang
        </h1>
        <BookingBtn />
      </div>
    </section>
  );
}
