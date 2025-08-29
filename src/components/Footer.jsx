import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';
import { navLinks } from '../utils/constants';

function Footer() {
  return (
    <footer className="bg-dark text-white py-10 px-4">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Company Info */}
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-bold text-primary mb-4">Tentang Cinta</h3>
          <p className="text-sm text-gray-300">
            Menghubungkan hati, membangun kisah abadi. Kami hadir untuk membimbing Anda menemukan dan merayakan cinta sejati.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="text-center md:text-left">
          <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="text-gray-300 hover:text-primary transition-colors duration-300"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Media & Contact */}
        <div className="text-center md:text-left">
          <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
          <div className="flex justify-center md:justify-start space-x-4 mb-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-primary transition-colors duration-300">
              <Instagram size={24} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-primary transition-colors duration-300">
              <Facebook size={24} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-primary transition-colors duration-300">
              <Twitter size={24} />
            </a>
            <a href="mailto:info@tentangcinta.com" className="text-gray-300 hover:text-primary transition-colors duration-300">
              <Mail size={24} />
            </a>
          </div>
          <p className="text-sm text-gray-300">Email: info@tentangcinta.com</p>
          <p className="text-sm text-gray-300">Phone: +62 812 3456 7890</p>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Tentang Cinta. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;