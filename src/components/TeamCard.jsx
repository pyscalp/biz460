import Card from './Card';

/**
 * TeamCard component to display individual team member details.
 * @param {object} props - Component props.
 * @param {string} props.name - Name of the team member.
 * @param {string} props.role - Role/title of the team member.
 * @param {string} props.description - Short description or bio.
 * @param {string} props.image - Path to the team member's image.
 */
function TeamCard({ name, role, description, image }) {
  return (
    <Card className="text-center">
      <img
        src={image}
        alt={name}
        className="w-32 h-32 rounded-full mx-auto object-cover mb-4 border-4 border-primary shadow-md"
        loading="lazy"
      />
      <h3 className="text-xl font-semibold text-dark mb-1">{name}</h3>
      <p className="text-primary font-medium mb-2">{role}</p>
      <p className="text-gray-600 text-sm">{description}</p>
    </Card>
  );
}

export default TeamCard;