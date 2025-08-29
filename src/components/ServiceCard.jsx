import Card from './Card';
import * as LucideIcons from 'lucide-react'; // Import all icons

/**
 * ServiceCard component to display individual service details.
 * @param {object} props - Component props.
 * @param {string} props.title - Title of the service.
 * @param {string} props.description - Description of the service.
 * @param {string} props.icon - Name of the Lucide icon to display.
 */
function ServiceCard({ title, description, icon }) {
  const IconComponent = LucideIcons[icon]; // Dynamically get the icon component

  return (
    <Card className="text-center transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
      <div className="flex justify-center items-center mb-4">
        {IconComponent && <IconComponent size={48} className="text-primary" />}
      </div>
      <h3 className="text-xl font-semibold text-dark mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </Card>
  );
}

export default ServiceCard;