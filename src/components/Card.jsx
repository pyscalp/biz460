/**
 * Reusable Card component.
 * @param {object} props - Component props.
 * @param {React.ReactNode} props.children - Card content.
 * @param {string} [props.className=''] - Additional CSS classes.
 */
function Card({ children, className = '' }) {
  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      {children}
    </div>
  );
}

export default Card;