import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import { updatedServicesData } from '../utils/constants';

function Services() {
  return (
    <div className="py-16 px-4 bg-light">
      <div className="container mx-auto">
        <h1 className="text-5xl font-bold text-dark text-center mb-12">Layanan Kami</h1>
        <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
          Kami menawarkan berbagai layanan yang dirancang untuk mendukung Anda dalam setiap tahap perjalanan cinta dan hubungan. Dari bimbingan personal hingga perencanaan acara spesial, kami siap membantu.
        </p>

        {/* Service Cards */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {updatedServicesData.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
              />
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section className="mb-16 bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">Paket Harga</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Basic Package */}
            <div className="border border-gray-200 rounded-lg p-6 text-center hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-2xl font-bold text-dark mb-4">Paket Harmoni</h3>
              <p className="text-5xl font-bold text-primary mb-4">Rp 500.000<span className="text-lg text-gray-500">/sesi</span></p>
              <ul className="text-gray-700 text-left mb-6 space-y-2">
                <li className="flex items-center"><span className="text-primary mr-2">&#10003;</span> 1 Sesi Konsultasi Personal</li>
                <li className="flex items-center"><span className="text-primary mr-2">&#10003;</span> Durasi 60 Menit</li>
                <li className="flex items-center"><span className="text-primary mr-2">&#10003;</span> Analisis Hubungan Awal</li>
                <li className="flex items-center"><span className="text-primary mr-2">&#10003;</span> Dukungan Email (1x)</li>
              </ul>
              <Button variant="primary">Pilih Paket</Button>
            </div>

            {/* Premium Package */}
            <div className="border-2 border-primary rounded-lg p-6 text-center relative overflow-hidden shadow-lg">
              <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg">Populer</div>
              <h3 className="text-2xl font-bold text-dark mb-4">Paket Abadi</h3>
              <p className="text-5xl font-bold text-primary mb-4">Rp 1.800.000<span className="text-lg text-gray-500">/4 sesi</span></p>
              <ul className="text-gray-700 text-left mb-6 space-y-2">
                <li className="flex items-center"><span className="text-primary mr-2">&#10003;</span> 4 Sesi Konsultasi Komprehensif</li>
                <li className="flex items-center"><span className="text-primary mr-2">&#10003;</span> Durasi 90 Menit/Sesi</li>
                <li className="flex items-center"><span className="text-primary mr-2">&#10003;</span> Rencana Aksi Personal</li>
                <li className="flex items-center"><span className="text-primary mr-2">&#10003;</span> Dukungan Prioritas Via Chat</li>
                <li className="flex items-center"><span className="text-primary mr-2">&#10003;</span> Akses ke Workshop Eksklusif</li>
              </ul>
              <Button variant="primary">Pilih Paket</Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">Mengapa Memilih Kami?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-lg text-gray-700">
            <div>
              <h3 className="font-semibold text-dark mb-2 flex items-center"><span className="text-primary mr-2">&#10003;</span> Pendekatan Personal</h3>
              <p className="mb-4">Setiap layanan disesuaikan dengan kebutuhan dan dinamika hubungan unik Anda.</p>
            </div>
            <div>
              <h3 className="font-semibold text-dark mb-2 flex items-center"><span className="text-primary mr-2">&#10003;</span> Ahli Berpengalaman</h3>
              <p className="mb-4">Tim kami terdiri dari konsultan dan terapis berlisensi dengan rekam jejak terbukti.</p>
            </div>
            <div>
              <h3 className="font-semibold text-dark mb-2 flex items-center"><span className="text-primary mr-2">&#10003;</span> Lingkungan Aman & Rahasia</h3>
              <p className="mb-4">Kami menjamin privasi dan kerahasiaan penuh dalam setiap sesi.</p>
            </div>
            <div>
              <h3 className="font-semibold text-dark mb-2 flex items-center"><span className="text-primary mr-2">&#10003;</span> Hasil Terukur</h3>
              <p className="mb-4">Fokus pada solusi praktis yang dapat Anda terapkan untuk melihat perubahan nyata.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Services;