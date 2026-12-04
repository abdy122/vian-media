import { useState } from "react";

export default function Form() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-100 bg-white p-5 shadow-lg md:p-8"
    >
      <h2 className="text-2xl font-black text-slate-900">Kirim Pesan</h2>
      <p className="mt-2 text-sm text-slate-500">
        Isi formulir berikut dan tim kami akan segera merespons pesan Anda.
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block text-sm font-bold text-slate-800"
          >
            Nama Lengkap
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            placeholder="Masukkan nama lengkap Anda"
            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block text-sm font-bold text-slate-800"
          >
            Alamat Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="nama@email.com"
            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-subject"
          className="mb-2 block text-sm font-bold text-slate-800"
        >
          Subjek
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          placeholder="Masukkan subjek pesan"
          className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
        />
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="mb-2 block text-sm font-bold text-slate-800"
        >
          Pesan
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows="6"
          placeholder="Tuliskan kebutuhan atau pertanyaan Anda"
          className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
        />
      </div>

      {submitted && (
        <div
          className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700"
          role="status"
        >
          Pesan Anda berhasil dikirim. Kami akan segera merespons.
        </div>
      )}

      <button
        type="submit"
        className="mt-5 h-12 w-full rounded-xl bg-blue-700 text-sm font-black text-white shadow-lg shadow-blue-700/20"
      >
        Kirim Pesan Sekarang
      </button>
    </form>
  );
}
