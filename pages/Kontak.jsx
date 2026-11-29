import Footer from "../src/components/Footer";
import Header from "../src/components/Header";
import Info from "../src/components/kontakComp/Info";
import Form from "../src/components/kontakComp/Form";
import Maps from "../src/components/kontakComp/Maps";

export default function Kontak() {
  return (
    <>
      <Header />
      <main className="flex flex-col items-center">
        <div className="w-full bg-black text-white p-6 md:p-10">
          <h1 className="uppercase md:text-7xl lg:text-[12rem] font-sora font-extrabold text-center tracking-wider text-5xl">
            Hubungi Kami
          </h1>
        </div>
        <div className="md:flex md:w-[90%] lg:w-[80%] md:mx-auto md:items-start font-poppins [&_label]:font-bold">
          <Info />
          <Form />
        </div>
        <Maps />
      </main>
      <Footer />
    </>
  );
}
