import igIcon from "../assets/icon/instagram.png";
import fbIcon from "../assets/icon/placeholder.png";
import youtubeIcon from "../assets/icon/youtube.png";
import titktokIcon from "../assets/icon/icons8-tiktok-96.png";
import mapsIcon from "../assets/icon/placeholder.png";
import phoneIcon from "../assets/icon/phone-svgrepo-com.svg";
import mailIcon from "../assets/icon/mail-svgrepo-com.svg";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full h-fit bg-black font-custom-poppins flex flex-col gap-8 text-left justify-between px-6 py-12 md:px-12 lg:flex-row lg:px-24 lg:py-16">
      <div className="md:flex md:flex-col md:gap-6 lg:max-w-[420px]">
        <div className="mr-auto">
          <h2 className="text-3xl text-white uppercase">Vians Media</h2>
          <p className="text-white md:w-[30ch] lg:w-[70ch]">
            Partner kreatif profesional untuk solusi media terbaik. Kami
            berkomitmen memberikan layanan berkualitas tinggi dengan peralatan
            terkini.
          </p>
        </div>
        <div className="[&>a]:w-[2rem] flex gap-4 mt-4">
          <a href="https://www.instagram.com/vians.media" target="_blank">
            <img src={igIcon} />
          </a>
          <a href="https://www.youtube.com/@viansmedia" target="_blank">
            <img src={youtubeIcon} />
          </a>
          <a href="https://www.tiktok.com/@vians.media" target="_blank">
            <img src={titktokIcon} />
          </a>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-8 mt-8 md:grid-cols-3 md:gap-10 md:w-full lg:w-[800px] lg:mt-0">
        <ul className="links [&>li]:flex [&>li]:flex-col [&>li]:gap-8">
          <h3 className="text-2xl text-white relative inline-block">
            Quick Links
          </h3>
          <li className="">
            <Link to="/">Beranda</Link>
          </li>
          <li>
            <Link to="/Profil">Profil</Link>
          </li>
          <li>
            <Link to="/Layanan">Layanan</Link>
          </li>
          <li>
            <Link to="/Portofolio">Portofolio</Link>
          </li>
          <li>
            <Link to="/Peralatan">Peralatan</Link>
          </li>
          <li>
            <Link to="/Kontak">Kontak</Link>
          </li>
        </ul>
        <ul>
          <h3 className="text-2xl text-white relative inline-block">
            Layanan Kami
          </h3>
          <li>
            <a href="#">Produksi Video</a>
          </li>
          <li>
            <a href="#">Live Streaming</a>
          </li>
          <li>
            <a href="#">Feedpage</a>
          </li>
          <li>
            <a href="#">Editing & Post-Ptoduction</a>
          </li>
        </ul>
        <div className="mt-8 md:mt-0">
          <h3 className="text-2xl text-white relative">Hubungi Kami</h3>
          <p>
            <img src={mapsIcon} />
            Jln Alamandar RT 04 RW 02 Kelurahan Bakunase 2, Kecamatan Kota Raja,
            Kota Kupang, NTT
          </p>
          <p>
            <img src={phoneIcon} />
            082146150797
          </p>
          <p>
            <img src={mailIcon} />
            viansmedia@gmail.com
          </p>
        </div>
      </div>
    </footer>
  );
}
