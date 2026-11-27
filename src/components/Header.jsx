import { useEffect, useState } from "react";
import BookingBtn from "./BookingBtn";
import menuIcon from "../assets/icon/hamburger.png";
import closeIcon from "../assets/icon/close.png";
import { Link } from "react-router-dom";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <header className="sticky top-0 z-50">
      <nav
        className={` flex justify-between px-6  w-full items-center transition-all duration-300 ${
          isScrolled
            ? "navbar"
            : "py-6 bg-black border-b-[1px] border-[#dede]  "
        }`}
      >
        <Link to="/" className="md:ml-auto">
          <img
            src="/src/assets/icon/Logo-Putih.png"
            alt="Logo"
            className={`transition-all duration-300 ${
              isScrolled ? "w-14 md:w-[90px]" : "w-20 md:w-[120px]"
            }`}
          />
        </Link>
        <ul
          className={`${
            isOpen ? "flex" : "hidden"
          } md:flex flex-col md:flex-row gap-4 font-bold text-amber-50 items-center nav-links absolute md:static ${
            isScrolled ? "top-16" : "top-20"
          } left-0 w-full md:w-auto bg-black/90 md:bg-transparent py-6 md:py-0 md:mx-auto md:items-center transition-all duration-300`}
        >
          <li>
            <Link to="/">Beranda</Link>
          </li>
          <li>
            <Link to="/Peralatan">Peralatan</Link>
          </li>
          <li>
            <Link to="/Layanan">Layanan</Link>
          </li>
          <li>
            <Link to="/Portofolio">portofolio</Link>
          </li>
          <li>
            <Link to="/Kontak">Kontak</Link>
          </li>
          <li>
            <Link to="/Profil">Profil</Link>
          </li>
          <BookingBtn />
        </ul>
        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          className="hamburger-btn block w-[1.5rem] md:hidden"
        >
          <img
            src={isOpen ? closeIcon : menuIcon}
            alt={isOpen ? "Tutup Menu" : "Buka Menu"}
            className="brightness-0 invert hover:brightness-100"
          />
        </button>
      </nav>
    </header>
  );
}
