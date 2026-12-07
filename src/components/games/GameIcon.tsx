import type { LucideIcon } from 'lucide-react';
import {
  ArrowRight,
  Blocks,
  Clock,
  Headphones,
  Image,
  Languages,
  Layers,
  MessageSquare,
  Palette,
  Users,
  Zap,
} from 'lucide-react';

const icons: Record<string, LucideIcon> = {
  image: Image,
  'arrow-right': ArrowRight,
  zap: Zap,
  palette: Palette,
  clock: Clock,
  users: Users,
  blocks: Blocks,
  layers: Layers,
  headphones: Headphones,
  languages: Languages,
  'message-square': MessageSquare,
};

export function gameIcon(name: string): LucideIcon {
  return icons[name] ?? Blocks;
}
