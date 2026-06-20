import { ImageWithFallback } from './figma/ImageWithFallback';
import logoImage from '../../imports/logo.png';

export function Logo({ className = "", size = "default" }: { className?: string; size?: "small" | "default" | "large" }) {
  const sizes = {
    small: { height: 32 },
    default: { height: 48 },
    large: { height: 64 }
  };

  const { height } = sizes[size];

  return (
    <ImageWithFallback
      src={logoImage}
      alt="HealwithDrFaryal - Heal • Realign • Awaken • Transform"
      style={{ height: `${height}px`, width: 'auto', mixBlendMode: 'multiply' }}
      className={className}
    />
  );
}
