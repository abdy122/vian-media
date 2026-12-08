export default function EquipmentCard({ id, image, title, desc, name, spec }) {
  return (
    <div
      className={`font-poppins flex flex-col items-center gap-2 shadow-2xl w-full h-full rounded-2xl overflow-hidden `}
    >
      <img
        src={image}
        className={`h-[220px] mx-auto mt-8 md:mt-12 ${
          id === 2
            ? "w-full max-w-none object-cover"
            : "w-[80%] max-w-[220px] object-contain"
        }`}
      />
      <div className="p-4 flex flex-col gap-4">
        <h2 className="text-[1.5rem] font-bold">{title}</h2>
        <p className="font-semibold text-gray-500 text-xl">{desc}</p>
        <div className="flex justify-between text-blue-400 font-bold">
          <p>{name}</p>
          <p>{spec}</p>
        </div>
      </div>
    </div>
  );
}
