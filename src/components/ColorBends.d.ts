import type { CSSProperties } from 'react';

export interface ColorBendsProps {
  rotation?: number;
  autoRotate?: number;
  speed?: number;
  colors?: string[];
  transparent?: boolean;
  scale?: number;
  frequency?: number;
  warpStrength?: number;
  mouseInfluence?: number;
  parallax?: number;
  noise?: number;
  iterations?: number;
  intensity?: number;
  bandWidth?: number;
  className?: string;
  style?: CSSProperties;
}

declare const ColorBends: React.FC<ColorBendsProps>;
export default ColorBends;
