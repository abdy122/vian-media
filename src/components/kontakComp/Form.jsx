import { useState } from "react";
import Label from "../ui/Label";
import Input from "../ui/Input";
import Button from "../ui/Button";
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
          <Label
            htmlFor="contact-name"
            labelName="Nama Lengkap"
            required={false}
          />
          <Input
            id="contact-name"
            name="name"
            type="text"
            required
            placeholder="Masukkan nama lengkap Anda"
          />
        </div>
        <div>
          <Label
            htmlFor="contact-email"
            labelName="Alamat Email"
            required={false}
          />
          <Input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="nama@email.com"
          />
        </div>
      </div>

      <div className="mt-5">
        <Label htmlFor="contact-subject" labelName="Subjek" required={false} />

        <Input
          id="contact-subject"
          name="subject"
          type="text"
          required
          placeholder="Masukkan subjek pesan"
        />
      </div>

      <div className="mt-5">
        <Label htmlFor="contact-message" labelName="Pesan" required={false} />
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

      <Button type="submit" name="Kirim Pesan Sekarang" />
    </form>
  );
}
