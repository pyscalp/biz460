import { motion } from 'framer-motion';

/**
 * Reusable Button component with variants and hover effects.
 * @param {object} props - Component props.
 * @param {'primary' | 'secondary' | 'outline'} [props.variant='primary'] - Button style variant.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {React.ReactNode} props.children - Button content.
 * @param {boolean} [props.disabled=false] - Whether the button is disabled.
 * @param {Function} [props.onClick] - Click event handler.
 * @param {'button' | 'submit' | 'reset'} [props.type='button'] - Button type.
 */
function Button({ variant = 'primary', className = '', children, disabled = false, onClick, type = 'button' }) {
  const baseStyles = 'px-6 py-3 rounded-full font-semibold transition-all duration-300 ease-in-out';
  let variantStyles = '';

  switch (variant) {
    case 'primary':
      variantStyles = 'bg-primary text-white hover:bg-pink-600 focus:ring-2 focus:ring-primary focus:ring-offset-2';
      break;
    case 'secondary':
      variantStyles = 'bg-secondary text-dark hover:bg-pink-200 focus:ring-2 focus:ring-secondary focus:ring-offset-2';
      break;
    case 'outline':
      variantStyles = 'border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-2 focus:ring-primary focus:ring-offset-2';
      break;
    default:
      variantStyles = 'bg-primary text-white hover:bg-pink-600 focus:ring-2 focus:ring-primary focus:ring-offset-2';
  }

  const disabledStyles = disabled ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variantStyles} ${disabledStyles} ${className}`}
      disabled={disabled}
      onClick={onClick}
      type={type}
    >
      {children}
    </motion.button>
  );
}

export default Button;