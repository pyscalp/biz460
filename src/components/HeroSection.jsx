import { motion } from 'framer-motion';
import Button from './Button';
import { Link } from 'react-router-dom';

/**
 * Full-screen Hero Section with animated headline.
 * @param {object} props - Component props.
 * @param {string} [props.title='Temukan Cinta Sejati Anda Bersama Kami'] - Main headline.
 * @param {string} [props.subtitle='Menghubungkan Hati, Membangun Kisah Abadi.'] - Value proposition.
 * @param {string} [props.ctaText='Mulai Petualangan Cinta Anda'] - Call to action button text.
 * @param {string} [props.ctaLink='/contact'] - Link for the CTA button.
 */
function HeroSection({
  title = 'Temukan Cinta Sejati Anda Bersama Kami',
  subtitle = 'Menghubungkan Hati, Membangun Kisah Abadi.',
  ctaText = 'Mulai Petualangan Cinta Anda',
  ctaLink = '/contact'
}) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-hero-gradient from-secondary to-accent opacity-90"></div>
      {/* Optional: Background Image Overlay */}
      {/* <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(/path/to/your/image.jpg)' }}></div> */}

      <div className="relative z-10 p-4 max-w-4xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight"
            variants={itemVariants}
          >
            {title}
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-white mb-8 max-w-2xl mx-auto"
            variants={itemVariants}
          >
            {subtitle}
          </motion.p>
          <motion.div variants={itemVariants}>
            <Link to={ctaLink}>
              <Button variant="primary" className="text-lg px-8 py-4">
                {ctaText}
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;