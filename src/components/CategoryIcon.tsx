import {
  BadgeCheck,
  Beer,
  BottleWine,
  Candy,
  CupSoda,
  Droplets,
  GlassWater,
  Headset,
  Leaf,
  Snowflake,
  Sparkles,
  UtensilsCrossed,
  Wallet,
  Wine,
  Zap,
} from 'lucide-react';
import type { CategoryItem } from '../types';

export function CategoryIcon({
  icon,
  className = 'w-5 h-5',
}: {
  icon: CategoryItem['icon'];
  className?: string;
}) {
  switch (icon) {
    case 'local_drink':
      return <CupSoda className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'bubble_chart':
      return <Sparkles className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'nutrition':
      return <Leaf className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'bolt':
      return <Zap className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'water_drop':
      return <Droplets className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'cheese':
      return <UtensilsCrossed className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'chocolate':
      return <Candy className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'sports_bar':
      return <Beer className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'wine_bar':
      return <Wine className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'liquor':
      return <BottleWine className={className} strokeWidth={1.75} aria-hidden="true" />;
    default:
      return <GlassWater className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
}

export function AdvantageIcon({
  icon,
  className = 'w-7 h-7',
}: {
  icon: 'verified' | 'payments' | 'ac_unit' | 'support_agent';
  className?: string;
}) {
  switch (icon) {
    case 'verified':
      return <BadgeCheck className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'payments':
      return <Wallet className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'ac_unit':
      return <Snowflake className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'support_agent':
      return <Headset className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
}
