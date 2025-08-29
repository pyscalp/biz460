import Card from './Card';
import { Quote } from 'lucide-react';

/**
 * TestimonialCard component to display a single testimonial.
 * @param {object} props - Component props.
 * @param {string} props.quote - The testimonial quote.
 * @param {string} props.author - The author of the testimonial.
 */
function TestimonialCard({ quote, author }) {
  return (
    <Card className="text-center p-6 bg-secondary bg-opacity-30">
      <Quote size={40} className="text-primary mx-auto mb-4" />
      <p className="text-dark italic mb-4">"{quote}"</p>
      <p className="text-primary font-semibold">- {author}</p>
    </Card>
  );
}

export default TestimonialCard;