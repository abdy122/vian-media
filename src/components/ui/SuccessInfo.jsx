export default function SuccessInfo({ message }) {
  return (
    <div
      className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700"
      role="status"
    >
      {message}
    </div>
  );
}
