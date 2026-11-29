import mapsIcon from "../../assets/icon/placeholder.png";
import telpIcon from "../../assets/icon/phone-svgrepo-com.svg";
import mailIcon from "../../assets/icon/mail-svgrepo-com.svg";
export default function Info() {
  return (
    <div className="w-[90%] md:w-[45%] mx-auto p-6 md:p-8">
      <h2 className="text-4xl font-bold ">Informasi Kontak</h2>
      <div className="flex flex-col gap-4 md:flex-row mt-6">
        <div className="w-fit p-4 bg-blue-400 rounded-4xl">
          <img src={mapsIcon} className="invert-100 w-8 " />
        </div>
        <div>
          <h3 className="font-bold">Alamat</h3>
          <p>
            Jln Alamandar RT 04 RW 02 Kelurahan Bakunase 2, Kecamatan Kota Raja,
            Kota Kupang, NTT
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-4 md:flex-row mt-6">
        <div className="w-fit p-4 bg-blue-400 rounded-4xl">
          <img src={telpIcon} className="invert-100 w-8 " />
        </div>
        <div>
          <h3 className="font-bold">Telepon</h3>
          <p>082146150797</p>
        </div>
      </div>
      <div className="flex flex-col gap-4 md:flex-row mt-6">
        <div className="w-fit p-4 bg-blue-400 rounded-4xl">
          <img src={mailIcon} className="invert-100 w-8 " />
        </div>
        <div>
          <h3 className="font-bold">Email</h3>
          <p>viansmedia@gmail.com</p>
        </div>
      </div>
    </div>
  );
}
