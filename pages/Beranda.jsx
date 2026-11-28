import Header from "../src/components/Header";
import Hero from "../src/components/Hero";
import Banner from "../src/components/Banner";
import Service from "../src/components/Service";
import Footer from "../src/components/Footer";
import Peralatan from "../src/components/Peralatan";

export default function Beranda() {
  return (
    <>
      <Header />
      <Hero />
      <Banner />
      <Service />
      <Peralatan />
      <Footer />
    </>
  );
}
