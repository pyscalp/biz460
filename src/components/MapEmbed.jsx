/**
 * MapEmbed component to display an embedded Google Map.
 * @param {object} props - Component props.
 * @param {string} [props.src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195116147683!3d-6.19597969550936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5d2c2d2d2d1%3A0x2e69f5d2c2d2d2d1!2sMonumen%20Nasional!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid'] - Google Maps embed URL.
 * @param {string} [props.title='Lokasi Kami'] - Title for the map iframe.
 */
function MapEmbed({ src = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195116147683!3d-6.19597969550936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5d2c2d2d2d1%3A0x2e69f5d2c2d2d2d1!2sMonumen%20Nasional!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid', title = 'Lokasi Kami' }) {
  return (
    <div className="w-full h-80 md:h-96 rounded-lg overflow-hidden shadow-lg">
      <iframe
        src={src}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={title}
      ></iframe>
    </div>
  );
}

export default MapEmbed;