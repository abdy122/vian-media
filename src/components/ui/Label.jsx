export default function Label({ labelName, htmlFor, required = true }) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-sm font-bold text-slate-800"
      >
        {labelName}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>
    </div>
  );
}
