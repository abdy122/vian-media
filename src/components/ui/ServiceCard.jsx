export default function serviceCard({
  cardNumber,
  arrowIcon,
  serviceType,
  serviceDesc,
}) {
  return (
    <div className="service-card group">
      <div className="flex justify-between">
        <p className="text-red-500">({cardNumber})</p>
        <img src={arrowIcon} className="w-8 invert-100 group-hover:invert-0 " />
      </div>
      <div className="service-card-content">
        <h1>{serviceType}</h1>
        <p>{serviceDesc}</p>
      </div>
    </div>
  );
}
