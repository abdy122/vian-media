import Button from "./ui/Button";
import LogoPutih from "../assets/icon/LOGO.png";

export default function Hero() {
  return (
    <section className="hero-section flex flex-col px-6 md:px-12 lg:px-16 justify-center items-center">
      <div className="flex flex-col z-10 text-white gap-4 md:mx-auto lg:mr-auto lg:ml-16 my-auto md:max-w-[620px] lg:max-w-none">
        <img
          src={LogoPutih}
          className="w-[230px] md:w-[250px] mx-auto lg:mx-0"
        />
        <h1 className="text-4xl md:text-[2.8rem] lg:text-[3rem] font-sora font-extrabold uppercase w-full md:w-[20ch] lg:w-[22ch] text-center lg:text-left  ">
          Selamat Datang di Website Resmi Vians Media NTT
        </h1>
        <Button link="/Booking" name="Booking Sekarang" />
      </div>
    </section>
  );
}
