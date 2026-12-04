import mapsIcon from "../../assets/icon/placeholder.png";
import telpIcon from "../../assets/icon/phone-svgrepo-com.svg";
import mailIcon from "../../assets/icon/mail-svgrepo-com.svg";
export default function Info() {
  const contactItems = [
    {
      title: "Alamat",
      text: "Jln Alamandar RT 04 RW 02, Kelurahan Bakunase 2, Kecamatan Kota Raja, Kota Kupang, NTT",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="h-6 w-6"
        >
          <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      ),
    },
    {
      title: "Telepon",
      text: "082146150797",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="h-6 w-6"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z" />
        </svg>
      ),
    },
    {
      title: "Email",
      text: "viansmedia@gmail.com",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="h-6 w-6"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      ),
    },
  ];

  return (
    <aside className="h-fit rounded-2xl border border-slate-100 bg-white p-6 shadow-lg md:p-8">
      <h2 className="text-2xl font-black text-slate-900">Informasi Kontak</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        Kami siap membantu kebutuhan proyek dan produksi Anda.
      </p>

      <div className="mt-6 space-y-5">
        {contactItems.map((item) => (
          <div key={item.title} className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white shadow-md shadow-blue-700/20">
              {item.icon}
            </div>
            <div>
              <h3 className="font-bold text-slate-900">{item.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {item.text}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-7 rounded-xl bg-linear-to-br from-blue-950 to-blue-700 p-5 text-white">
        <p className="text-xs font-bold uppercase tracking-wider text-blue-200">
          Jam Layanan
        </p>
        <p className="mt-2 text-sm font-bold">Senin — Sabtu</p>
        <p className="text-sm text-blue-100">08.00 — 17.00 WITA</p>
      </div>
    </aside>
  );
}
