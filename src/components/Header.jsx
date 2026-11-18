import BookingBtn from "./BookingBtn";
export default function Header() {
  return (
    <header>
      <nav className="navbar flex justify-between py-6 px-6 fixed w-full items-center ">
        <img src="/src/assets/icon/Logo-Putih.png" width={80} />
        <ul className="flex gap-4 font-bold text-amber-50 items-center nav-links">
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
        <button className="hamburger-btn block w-[2rem]">
          <img
            src="/src/assets/icon/hamburger-menu-svgrepo-com.svg"
            className="brightness-0 invert hover:brightness-100 invert"
          />
        </button>
      </nav>
    </header>
  );
}
