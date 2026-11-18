import BookingBtn from "./BookingBtn";

export default function Hero() {
  return (
    <section className="hero-section w-full h-[100vh] bg-center bg-cover bg-fixed flex flex-col justify-center items-center">
      <div className="hero-title z-10 text-amber-50">
        <p className="text-2xl">
          <img src="/src/assets/icon/LOGO.png" className="w-[150px]" />
        </p>
        <h1 className="text-5xl font-bolder font-custom-sora uppercase w-[13ch]">
          Siaran Lancar, Konten Keren, Semua Beres di Tangan Katong.
        </h1>
        <BookingBtn />
      </div>
    </section>
  );
}
