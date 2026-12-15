import type { KeyboardEvent, ReactNode } from 'react';
import GlassSurface from './GlassSurface.jsx';

interface GlassBoxProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  borderRadius?: number;
  backgroundOpacity?: number;
  distortionScale?: number;
  displace?: number;
  refraction?: boolean;
  onClick?: () => void;
  role?: string;
  tabIndex?: number;
  onKeyDown?: (e: KeyboardEvent<HTMLDivElement>) => void;
}

export function GlassBox({
  children,
  className = '',
  innerClassName = '',
  borderRadius = 18,
  backgroundOpacity = 0.08,
  distortionScale = -160,
  displace = 0.45,
  refraction = true,
  onClick,
  role,
  tabIndex,
  onKeyDown,
}: GlassBoxProps) {
  return (
    <div
      onClick={onClick}
      role={role}
      tabIndex={tabIndex}
      onKeyDown={onKeyDown}
      className={className}
    >
      <GlassSurface
        width="100%"
        height="auto"
        borderRadius={borderRadius}
        distortionScale={distortionScale}
        displace={displace}
        backgroundOpacity={backgroundOpacity}
        refraction={refraction}
        className="glass-surface--card"
      >
        <div className={innerClassName}>{children}</div>
      </GlassSurface>
    </div>
  );
}
