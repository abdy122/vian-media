export default function Label({ labelName, htmlFor }) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-sm font-bold text-slate-800"
      >
        {labelName} <span className="text-red-500">*</span>
      </label>
    </div>
  );
}
