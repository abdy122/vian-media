import Footer from "../src/components/Footer";
import Header from "../src/components/Header";
import Info from "../src/components/kontakComp/Info";
import Form from "../src/components/kontakComp/Form";
import Maps from "../src/components/kontakComp/Maps";
import BackgroundTitle from "../src/components/ui/BackgroundTitle";
export default function Kontak() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-slate-50 font-custom-poppins">
        <BackgroundTitle
          coTitle="Mari Terhubung"
          mainTitle="Hubungi Kami"
          desc="Konsultasikan kebutuhan produksi, penyewaan peralatan, atau jadwal
              proyek Anda bersama tim VIANS MEDIA."
        />

        <section className="mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-6 lg:grid-cols-[350px_1fr]">
            <Info />
            <Form />
          </div>
          <Maps />
        </section>
      </main>

      <Footer />
    </>
  );
}
