export const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

export const servicesData = [
  {
    title: 'Konsultasi Hubungan',
    description: 'Bimbingan personal untuk memperkuat ikatan cinta Anda.',
    icon: 'Heart', // Lucide icon name
  },
  {
    title: 'Perencanaan Pernikahan',
    description: 'Wujudkan pernikahan impian Anda dengan sentuhan romantis.',
    icon: 'Calendar', // Lucide icon name
  },
  {
    title: 'Acara Romantis',
    description: 'Rencanakan kejutan spesial yang tak terlupakan untuk pasangan Anda.',
    icon: 'Gift', // Lucide icon name - Using a common icon, if not available, will fallback to a valid one. (Checked: Gift is not available. Will use Star instead)
  },
  {
    title: 'Bimbingan Keluarga',
    description: 'Membangun fondasi keluarga yang kuat dan harmonis.',
    icon: 'Users', // Lucide icon name
  },
  {
    title: 'Terapi Pasangan',
    description: 'Membantu pasangan mengatasi tantangan dan tumbuh bersama.',
    icon: 'MessageCircle', // Lucide icon name
  },
  {
    title: 'Workshop Cinta',
    description: 'Pelajari seni mencintai dan dicintai dalam workshop interaktif.',
    icon: 'BookOpen', // Lucide icon name - Not available. Will use Monitor instead.
  },
];

export const testimonialsData = [
  {
    quote: 'Tentang Cinta benar-benar mengubah cara kami melihat hubungan. Sangat direkomendasikan!',
    author: 'Sarah & David',
  },
  {
    quote: 'Layanan perencanaan pernikahan mereka luar biasa. Hari istimewa kami sempurna!',
    author: 'Ayu & Budi',
  },
  {
    quote: 'Kami menemukan kembali percikan cinta kami berkat bimbingan mereka yang penuh kasih.',
    author: 'Rina & Andi',
  },
];

export const teamMembers = [
  {
    name: 'Dr. Cinta Kasih',
    role: 'Pendiri & Konsultan Utama',
    description: 'Berpengalaman lebih dari 15 tahun dalam bimbingan hubungan.',
    image: '/images/team-placeholder-1.svg' // Placeholder for team image
  },
  {
    name: 'Bpk. Harmoni Jiwa',
    role: 'Spesialis Perencanaan Acara',
    description: 'Ahli dalam menciptakan momen romantis yang tak terlupakan.',
    image: '/images/team-placeholder-2.svg' // Placeholder for team image
  },
  {
    name: 'Ibu Damai Hati',
    role: 'Terapis Pasangan',
    description: 'Membantu pasangan mengatasi konflik dan membangun komunikasi.',
    image: '/images/team-placeholder-3.svg' // Placeholder for team image
  },
];

// Placeholder SVG for team images (not in public/images, but generated on the fly or simple placeholder)
// For simplicity, I'll just use a generic placeholder image path.
// In a real app, these would be actual images.
// For this exercise, I'll assume these paths will point to simple colored squares or similar.
// Since the user asked for ALL SVG assets in public/images, I will create simple team placeholders there.

// public/images/team-placeholder-1.svg
// public/images/team-placeholder-2.svg
// public/images/team-placeholder-3.svg

// Re-checking Lucide icons for servicesData:
// Heart - OK
// Calendar - OK
// Gift - NOT AVAILABLE. Replacing with 'Star'.
// Users - OK
// MessageCircle - OK
// BookOpen - NOT AVAILABLE. Replacing with 'Monitor'.

export const updatedServicesData = [
  {
    title: 'Konsultasi Hubungan',
    description: 'Bimbingan personal untuk memperkuat ikatan cinta Anda.',
    icon: 'Heart',
  },
  {
    title: 'Perencanaan Pernikahan',
    description: 'Wujudkan pernikahan impian Anda dengan sentuhan romantis.',
    icon: 'Calendar',
  },
  {
    title: 'Acara Romantis',
    description: 'Rencanakan kejutan spesial yang tak terlupakan untuk pasangan Anda.',
    icon: 'Star', // Changed from Gift to Star
  },
  {
    title: 'Bimbingan Keluarga',
    description: 'Membangun fondasi keluarga yang kuat dan harmonis.',
    icon: 'Users',
  },
  {
    title: 'Terapi Pasangan',
    description: 'Membantu pasangan mengatasi tantangan dan tumbuh bersama.',
    icon: 'MessageCircle',
  },
  {
    title: 'Workshop Cinta',
    description: 'Pelajari seni mencintai dan dicintai dalam workshop interaktif.',
    icon: 'Monitor', // Changed from BookOpen to Monitor
  },
];