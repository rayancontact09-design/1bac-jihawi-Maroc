import {
  AlertCircle,
  AlertTriangle,
  Bell,
  Book,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  ClipboardList,
  Eye,
  EyeOff,
  FileText,
  Globe,
  GraduationCap,
  HelpCircle,
  Home,
  Info,
  Languages,
  Loader2,
  LogOut,
  type LucideIcon,
  Mail,
  Moon,
  Plus,
  Search,
  Settings,
  Share2,
  Sparkles,
  Star,
  Target,
  X,
  XCircle,
} from 'lucide-react-native';
import type { StyleProp, ViewStyle } from 'react-native';

import { colors } from '@/theme/colors';

/**
 * Central icon registry. Every icon used in the app must be named here so
 * we have one place to swap the underlying icon library later without
 * touching call sites.
 */
const iconRegistry = {
  home: Home,
  book: Book,
  'book-open': BookOpen,
  languages: Languages,
  moon: Moon,
  globe: Globe,
  settings: Settings,
  'chevron-right': ChevronRight,
  'chevron-left': ChevronLeft,
  'clipboard-list': ClipboardList,
  'graduation-cap': GraduationCap,
  sparkles: Sparkles,
  close: X,
  check: Check,
  'check-circle': CheckCircle2,
  bell: Bell,
  info: Info,
  'file-text': FileText,
  'help-circle': HelpCircle,
  'log-out': LogOut,
  mail: Mail,
  share: Share2,
  search: Search,
  plus: Plus,
  star: Star,
  target: Target,
  'alert-circle': AlertCircle,
  'alert-triangle': AlertTriangle,
  'x-circle': XCircle,
  eye: Eye,
  'eye-off': EyeOff,
  spinner: Loader2,
} as const satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof iconRegistry;

export interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
  style?: StyleProp<ViewStyle>;
}

export function Icon({
  name,
  size = 24,
  color = colors.textPrimary,
  strokeWidth = 2,
  style,
}: IconProps) {
  const LucideIconComponent = iconRegistry[name];
  return <LucideIconComponent size={size} color={color} strokeWidth={strokeWidth} style={style} />;
}
