export default function Form() {
  return (
    <div className="w-[80%] mx-auto shadow-2xl py-12 rounded-2xl">
      <h2 className="text-4xl font-bold px-8">Kirim Pesan</h2>
      <div className="flex flex-col items-center ">
        <div className="flex flex-col gap-3 mt-6 mx-auto w-full pl-8 ">
          <label htmlFor="name">Nama Lengkap</label>
          <input
            type="text"
            className="w-[90%] h-10 rounded-[10px] border-[1px] pl-4"
            placeholder="Masukkan nama Lengkap Anda"
          />
        </div>
        <div className="flex flex-col gap-3 mt-6 w-full pl-8">
          <label htmlFor="email">Alamat Email</label>
          <input
            type="text"
            className="w-[90%] h-10 rounded-[10px] border-[1px] pl-4"
            placeholder="Masukkan Alamat Email Anda"
          />
        </div>
        <div className="flex flex-col gap-3 mt-6 w-full pl-8">
          <label htmlFor="name">Subjek</label>
          <input
            type="text"
            className="w-[90%] h-10 rounded-[10px] border-[1px] pl-4"
            placeholder="Masukkan Subjek Pesan"
          />
        </div>
        <div className="w-full md:flex md:flex-col px-8 mt-6">
          <label htmlFor="pesan">Pesan</label>
          <textarea
            name="pesan"
            className="w-[95%] h-[200px] border-[1px] rounded-2xl mt-3"
          ></textarea>
          <button className="w-[95%] text-center bg-blue-400 h-10 rounded-2xl mt-4 text-white font-bold">
            Kirim Pesan Sekarang
          </button>
        </div>
      </div>
    </div>
  );
}
