import GallerySection from '../components/GallerySection';
import { useState } from 'react';

function Gallery() {
  const allImages = [
    '/images/gallery-1.svg',
    '/images/gallery-2.svg',
    '/images/gallery-3.svg',
    '/images/gallery-4.svg',
    '/images/gallery-5.svg',
    '/images/gallery-6.svg',
    // Add more if needed, up to 9 for a nice grid
    '/images/gallery-1.svg', // Duplicate for more images
    '/images/gallery-2.svg',
    '/images/gallery-3.svg',
  ];

  const categories = ['All', 'Weddings', 'Events', 'Portraits'];
  const [activeCategory, setActiveCategory] = useState('All');

  // Simple filtering logic (for demonstration, actual filtering would be more complex with image metadata)
  const filteredImages = activeCategory === 'All' ? allImages : allImages.filter((img, index) => {
    // Dummy filtering based on index for demonstration
    if (activeCategory === 'Weddings') return index % 2 === 0;
    if (activeCategory === 'Events') return index % 3 === 0;
    if (activeCategory === 'Portraits') return index % 4 === 0;
    return true;
  });

  return (
    <div className="py-16 px-4 bg-light">
      <div className="container mx-auto">
        <h1 className="text-5xl font-bold text-dark text-center mb-12">Galeri Momen Cinta</h1>
        <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
          Jelajahi koleksi foto-foto indah yang mengabadikan kebahagiaan dan momen tak terlupakan dari klien kami.
        </p>

        {/* Categories Filter */}
        <div className="flex justify-center flex-wrap gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ease-in-out
                ${activeCategory === category
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white text-dark border border-gray-300 hover:bg-gray-100'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        <GallerySection images={filteredImages} title="" description="" /> {/* Pass empty title/description as it's already above */}
      </div>
    </div>
  );
}

export default Gallery;