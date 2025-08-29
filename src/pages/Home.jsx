import HeroSection from '../components/HeroSection';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import { updatedServicesData, testimonialsData } from '../utils/constants';

function Home() {
  // Take first 3 services for preview
  const previewServices = updatedServicesData.slice(0, 3);

  return (
    <>
      <HeroSection />

      {/* Services Preview Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-dark mb-4">Layanan Kami</h2>
          <p className="text-lg text-gray-600 mb-12">
            Kami hadir untuk membimbing Anda dalam setiap langkah perjalanan cinta.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {previewServices.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
              />
            ))}
          </div>
          <div className="mt-12">
            <Link to="/services">
              <Button variant="outline">Lihat Semua Layanan</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-light">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-dark mb-4">Apa Kata Klien Kami</h2>
          <p className="text-lg text-gray-600 mb-12">
            Kisah sukses dan kebahagiaan yang telah kami bantu wujudkan.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonialsData.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                quote={testimonial.quote}
                author={testimonial.author}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 px-4 bg-primary text-white text-center">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold mb-4">Siap Memulai Perjalanan Cinta Anda?</h2>
          <p className="text-xl mb-8">
            Hubungi kami hari ini untuk konsultasi gratis dan temukan bagaimana kami bisa membantu.
          </p>
          <Link to="/contact">
            <Button variant="secondary" className="text-lg px-8 py-4">
              Hubungi Kami Sekarang
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;