import {
  Apple, CalendarCheck, Clock, Dumbbell, Flame, Gauge, Globe, Handshake, HeartPulse, Lightbulb, Medal, MessageCircle,
  Move, ShieldCheck, Timer, Trophy, UserCheck, Users, Zap, Activity, Target, Bike, type LucideIcon,
} from 'lucide-react';

export const ICONS: Record<string, LucideIcon> = {
  Apple, CalendarCheck, Clock, Dumbbell, Flame, Gauge, Globe, Handshake, HeartPulse, Lightbulb, Medal, MessageCircle,
  Move, ShieldCheck, Timer, Trophy, UserCheck, Users, Zap, Activity, Target, Bike,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = ICONS[name] ?? Dumbbell;
  return <C className={className} aria-hidden="true" />;
}
