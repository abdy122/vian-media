export default function Input({ id, name, type, placeholder }) {
  return (
    <input
      id={id}
      name={name}
      type={type}
      required
      placeholder={placeholder}
      className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
    />
  );
}
