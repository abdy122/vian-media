import Footer from "../src/components/Footer";
import Header from "../src/components/Header";
import Info from "../src/components/kontakComp/info";
import Form from "../src/components/kontakComp/form";
import Maps from "../src/components/kontakComp/Maps";

export default function Kontak() {
  return (
    <>
      <Header />
      <main className="flex flex-col items-center">
        <div className="w-full bg-black text-white p-8">
          <h1 className=" uppercase md:text-[12rem] font-custom-poppins font-extrabold text-center tracking-wider font-sora text-5xl">
            Hubungi Kami
          </h1>
        </div>
        <div className="md:flex md:w-[80%] md:mx-auto font-poppins [&_label]:font-bold">
          <Info />
          <Form />
        </div>
        <Maps />
      </main>
      <Footer />
    </>
  );
}
