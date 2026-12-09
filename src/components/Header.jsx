import { useEffect, useState } from "react";
import Button from "../components/ui/Button";
import menuIcon from "../assets/icon/hamburger.png";
import closeIcon from "../assets/icon/close.png";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isBeranda = location.pathname === "/";
  const showNavbarStyle = isScrolled || !isBeranda || isOpen;

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    setIsOpen(false);

    if (isBeranda) {
      window.scrollTo({ top: 0, behavior: "auto" });
      setIsScrolled(false);
    } else {
      setIsScrolled(true);
    }

    const handleScroll = () => {
      if (isBeranda) {
        setIsScrolled(window.scrollY > 50);
      }
    };

    window.requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [location.pathname, isBeranda]);

  return (
    <header
      className={`top-0 z-50 w-full ${
        isBeranda && !isScrolled ? "absolute" : "sticky"
      }`}
    >
      <nav
        style={
          showNavbarStyle
            ? { background: "var(--gradient-bg)", padding: "1rem" }
            : { background: "transparent", padding: "1.5rem 1.5rem" }
        }
        className="relative flex justify-between px-6 w-full items-center transition-all duration-300 z-50"
      >
        <Link to="/" className="lg:ml-auto">
          <img
            src="/src/assets/icon/Logo-Putih.png"
            alt="Logo"
            className={`transition-all duration-300 ${
              showNavbarStyle ? "w-14 md:w-[90px]" : "w-20 md:w-[120px]"
            }`}
          />
        </Link>
        <ul
          className={`${
            isOpen ? "flex" : "hidden"
          } lg:flex flex-col lg:flex-row gap-4 font-bold text-amber-50 items-center nav-links absolute lg:static ${
            showNavbarStyle ? "top-16" : "top-20"
          } left-0 w-full lg:w-auto bg-black/90 lg:bg-transparent py-6 lg:py-0 lg:mx-auto lg:items-center transition-all duration-300`}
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
          <li>
            <Button link="/Booking" name="Booking Sekarang" />
          </li>
        </ul>
        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          className="hamburger-btn block w-[1.5rem] lg:hidden"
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
