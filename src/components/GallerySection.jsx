import { motion } from 'framer-motion';
import { useState } from 'react';

/**
 * GallerySection component to display a grid of images with animations and lazy loading.
 * @param {object} props - Component props.
 * @param {Array<string>} props.images - Array of image paths.
 * @param {string} [props.title='Our Gallery'] - Title for the section.
 * @param {string} [props.description='Explore beautiful moments and cherished memories.'] - Description for the section.
 */
function GallerySection({ images, title = 'Our Gallery', description = 'Explore beautiful moments and cherished memories.' }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');

  const openLightbox = (imageSrc) => {
    setSelectedImage(imageSrc);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedImage('');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="py-16 px-4 bg-light">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold text-dark mb-4">{title}</h2>
        <p className="text-lg text-gray-600 mb-12">{description}</p>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {images.map((image, index) => (
            <motion.div
              key={index}
              className="relative overflow-hidden rounded-lg shadow-lg group cursor-pointer"
              variants={itemVariants}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
              onClick={() => openLightbox(image)}
            >
              <img
                src={image}
                alt={`Gallery Image ${index + 1}`}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy" // Lazy load images
              />
              <div className="absolute inset-0 bg-primary bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-lg font-semibold">View</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {lightboxOpen && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeLightbox}
        >
          <motion.img
            src={selectedImage}
            alt="Lightbox Image"
            className="max-w-full max-h-full object-contain rounded-lg shadow-xl"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on image
          />
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white text-4xl font-bold p-2 rounded-full hover:bg-gray-700 transition-colors"
            aria-label="Close Lightbox"
          >
            &times;
          </button>
        </motion.div>
      )}
    </section>
  );
}

export default GallerySection;