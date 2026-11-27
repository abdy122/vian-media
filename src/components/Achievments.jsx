export default function Achievments() {
  return (
    <section className=" achieve-section w-full [div>&]:py-24 grid grid-cols-2 md:grid-cols-4 px-8 mx-auto gap-4 md:gap-8 md:px-24 bg-black text-white">
      <div className="border-t-[1px] border-white md:border-b-[1px]">
        <h2>80+</h2>
        <span>Projek Selesai</span>
      </div>
      <div className="border-t-[1px] border-white md:border-b-[1px]">
        <h2>12</h2>
        <span>Penghargaan</span>
      </div>
      <div className="border-y-[1px] border-white">
        <h2>2</h2>
        <span>Tahun Beroperasi</span>
      </div>
      <div className="border-y-[1px] border-white">
        <h2>96%</h2>
        <span>Klien kembali</span>
      </div>
    </section>
  );
}
