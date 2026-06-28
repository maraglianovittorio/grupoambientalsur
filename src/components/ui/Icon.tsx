import type { LucideProps } from 'lucide-react';
import {
  AtSign,
  BadgeCheck,
  BriefcaseBusiness,
  CircleCheck,
  CircleDashed,
  Clock3,
  Factory,
  FlaskConical,
  Globe,
  Heart,
  Leaf,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  MessageCircle,
  Microscope,
  Moon,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  Sprout,
  Sun,
  Share2,
  X,
  Zap,
  Eye,
  FileText,
} from 'lucide-react';

const iconMap = {
  badgeCheck: BadgeCheck,
  briefcaseBusiness: BriefcaseBusiness,
  circleCheck: CircleCheck,
  clock3: Clock3,
  atSign: AtSign,
  factory: Factory,
  flaskConical: FlaskConical,
  globe: Globe,
  heart: Heart,
  leaf: Leaf,
  lightbulb: Lightbulb,
  mail: Mail,
  mapPin: MapPin,
  menu: Menu,
  messageCircle: MessageCircle,
  messageSquare: MessageSquare,
  microscope: Microscope,
  moon: Moon,
  phone: Phone,
  shieldCheck: ShieldCheck,
  circleDashed: CircleDashed,
  share2: Share2,
  slidersHorizontal: SlidersHorizontal,
  sprout: Sprout,
  sun: Sun,
  x: X,
  zap: Zap,
  eye: Eye,
  fileText: FileText,
} as const;

export type IconName = keyof typeof iconMap;

interface IconProps extends LucideProps {
  name: IconName;
}

const Icon: React.FC<IconProps> = ({ name, ...props }) => {
  const LucideIcon = iconMap[name];
  return <LucideIcon {...props} />;
};

export default Icon;
