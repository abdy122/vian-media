export default function BackgroundTitle({ coTitle, mainTitle, desc }) {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-slate-950 via-blue-950 to-blue-700 px-6 py-16 text-white md:py-20">
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />
      <div className="relative mx-auto max-w-6xl text-center">
        <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold">
          {coTitle}
        </span>
        <h1 className="text-4xl font-poppins font-black md:text-6xl">
          {mainTitle}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base text-blue-100 md:text-lg">
          {desc}
        </p>
      </div>
    </section>
  );
}
