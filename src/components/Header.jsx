import { useState } from "react";
import BookingBtn from "./BookingBtn";
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <header>
      <nav className="navbar flex justify-between py-6 px-6 fixed w-full items-center ">
        <img
          src="/src/assets/icon/Logo-Putih.png"
          width={80}
          className="md:ml-auto"
        />
        <ul
          className={`${
            isOpen ? "flex" : "hidden"
          } md:flex flex-col md:flex-row gap-4 font-bold text-amber-50 items-center nav-links absolute md:static top-20 left-0 w-full md:w-auto bg-black/90 md:bg-transparent py-6 md:py-0 md:mx-auto md:items-center`}
        >
          <li>
            <a href="#">Beranda</a>
          </li>
          <li>
            <a href="#">Peralatan</a>
          </li>
          <li>
            <a href="#">Layanan</a>
          </li>
          <li>
            <a href="#">portofolio</a>
          </li>
          <li>
            <a href="#">Kontak</a>
          </li>
          <li>
            <a href="#">Profil</a>
          </li>
          <BookingBtn />
        </ul>
        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          className="hamburger-btn block w-[2rem] md:hidden"
        >
          <img
            src="/src/assets/icon/hamburger-menu-svgrepo-com.svg"
            className="brightness-0 invert hover:brightness-100 invert"
          />
        </button>
      </nav>
    </header>
  );
}
