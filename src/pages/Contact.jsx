import ContactForm from '../components/ContactForm';
import MapEmbed from '../components/MapEmbed';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

function Contact() {
  return (
    <div className="py-16 px-4 bg-light">
      <div className="container mx-auto">
        <h1 className="text-5xl font-bold text-dark text-center mb-12">Hubungi Kami</h1>
        <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
          Kami siap mendengarkan dan membantu Anda. Jangan ragu untuk menghubungi kami melalui formulir, telepon, atau email.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <ContactForm />
          </div>

          {/* Contact Info & Map */}
          <div>
            {/* Contact Info */}
            <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
              <h3 className="text-2xl font-bold text-dark mb-6 text-center">Informasi Kontak</h3>
              <div className="space-y-4 text-gray-700">
                <div className="flex items-center">
                  <MapPin size={24} className="text-primary mr-4" />
                  <p>Jl. Kasih Sayang No. 123, Jakarta Pusat, Indonesia</p>
                </div>
                <div className="flex items-center">
                  <Phone size={24} className="text-primary mr-4" />
                  <p>+62 812 3456 7890</p>
                </div>
                <div className="flex items-center">
                  <Mail size={24} className="text-primary mr-4" />
                  <p>info@tentangcinta.com</p>
                </div>
                <div className="flex items-center">
                  <Clock size={24} className="text-primary mr-4" />
                  <p>Senin - Jumat: 09:00 - 17:00 WIB</p>
                </div>
              </div>
            </div>

            {/* Map Embed */}
            <MapEmbed />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;