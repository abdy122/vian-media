export default function Maps() {
  return (
    <div className="h-100 md:h-125 overflow-hidden shadow-2xl w-[90%] md:w-[80%] my-12 md:my-16">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3926.924373052915!2d123.59234107600192!3d-10.18679711006605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2c569b001c8c9589%3A0x9796597dfb3574fd!2sVIANS%20MEDIA!5e0!3m2!1sen!2sid!4v1753087280793!5m2!1sen!2sid"
        frameBorder="0"
        width="600"
        height="450"
        allowFullScreen=""
        style={{ border: 0 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-full border-none overflow-hidden shadow-2xl rounded-2xl"
      ></iframe>
    </div>
  );
}
