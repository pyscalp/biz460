import TeamCard from '../components/TeamCard';
import { teamMembers } from '../utils/constants';
import { Heart, Users, Globe } from 'lucide-react'; // Using valid Lucide icons

function About() {
  return (
    <div className="py-16 px-4 bg-light">
      <div className="container mx-auto">
        <h1 className="text-5xl font-bold text-dark text-center mb-12">Tentang Kami</h1>

        {/* Company Story */}
        <section className="mb-16 bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold text-primary mb-6 text-center">Kisah Kami</h2>
          <div className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
            <p className="mb-4">
              Didirikan dengan keyakinan mendalam pada kekuatan cinta, Tentang Cinta lahir dari keinginan untuk membantu individu dan pasangan membangun hubungan yang kuat, sehat, dan langgeng. Kami percaya bahwa setiap orang berhak mengalami kebahagiaan sejati dalam cinta, dan misi kami adalah menjadi jembatan menuju impian tersebut.
            </p>
            <p className="mb-4">
              Sejak awal, kami telah mendedikasikan diri untuk menyediakan bimbingan yang personal, empati, dan profesional. Dari konsultasi hubungan hingga perencanaan pernikahan yang tak terlupakan, setiap layanan kami dirancang untuk memenuhi kebutuhan unik Anda, dengan fokus pada komunikasi, pengertian, dan pertumbuhan bersama.
            </p>
            <p>
              Kami bangga menjadi bagian dari perjalanan cinta banyak klien kami, menyaksikan mereka menemukan kebahagiaan, mengatasi tantangan, dan merayakan momen-momen paling berharga dalam hidup. Bergabunglah dengan komunitas Tentang Cinta dan mulailah babak baru dalam kisah cinta Anda.
            </p>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">Misi, Visi & Nilai Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <Heart size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark mb-2">Misi</h3>
              <p className="text-gray-600">
                Membimbing individu dan pasangan dalam membangun hubungan yang harmonis dan penuh kasih melalui layanan yang personal dan profesional.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <Globe size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark mb-2">Visi</h3>
              <p className="text-gray-600">
                Menjadi penyedia layanan hubungan terkemuka yang diakui secara global, menciptakan dampak positif pada jutaan kisah cinta.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <Users size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark mb-2">Nilai</h3>
              <ul className="list-disc list-inside text-gray-600 text-left mx-auto max-w-xs">
                <li>Empati & Pengertian</li>
                <li>Integritas & Kepercayaan</li>
                <li>Pertumbuhan & Inovasi</li>
                <li>Komitmen & Passion</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Our Team */}
        <section>
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">Tim Kami</h2>
          <p className="text-lg text-gray-600 text-center mb-12">
            Temui para ahli yang berdedikasi untuk membantu Anda.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <TeamCard
                key={index}
                name={member.name}
                role={member.role}
                description={member.description}
                image={member.image}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;