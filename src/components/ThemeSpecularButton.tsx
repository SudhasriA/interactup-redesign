import React, { useEffect, useState } from 'react';
import SpecularButton, { type SpecularButtonProps } from './SpecularButton';

interface ThemeSpecularButtonProps extends Omit<SpecularButtonProps, 'onClick'> {
  variant?: 'primary' | 'secondary';
  href?: string;
  external?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

function readTheme(): 'night' | 'day' {
  if (typeof document === 'undefined') return 'night';
  return document.documentElement.getAttribute('data-theme') === 'day' ? 'day' : 'night';
}

export default function ThemeSpecularButton({
  variant = 'primary',
  href,
  external,
  onClick,
  size = 'md',
  radius = 999,
  className = '',
  children,
  ...rest
}: ThemeSpecularButtonProps) {
  const [theme, setTheme] = useState<'night' | 'day'>(readTheme);

  useEffect(() => {
    setTheme(readTheme());
    const observer = new MutationObserver(() => {
      setTheme(readTheme());
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  const isNight = theme === 'night';
  const isPrimary = variant === 'primary';

  const themeProps = isNight
    ? isPrimary
      ? {
          tint: '#f1f5f9',
          tintOpacity: 0.96,
          textColor: '#03060f',
          lineColor: '#bfdbfe',
          baseColor: '#93c5fd',
          blur: 8,
        }
      : {
          tint: '#0b1834',
          tintOpacity: 0.72,
          textColor: '#f1f5f9',
          lineColor: '#60a5fa',
          baseColor: '#3b82f6',
          blur: 10,
        }
    : isPrimary
      ? {
          tint: '#0f172a',
          tintOpacity: 0.96,
          textColor: '#ffffff',
          lineColor: '#93c5fd',
          baseColor: '#1e293b',
          blur: 8,
        }
      : {
          tint: '#ffffff',
          tintOpacity: 0.78,
          textColor: '#0f172a',
          lineColor: '#94a3b8',
          baseColor: '#cbd5e1',
          blur: 10,
        };

  const handleClick: React.MouseEventHandler<HTMLButtonElement> = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || !href) return;
    if (href.startsWith('#')) {
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      else window.location.hash = href;
    } else if (external || /^https?:\/\//i.test(href)) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = href;
    }
  };

  return (
    <SpecularButton
      size={size}
      radius={radius}
      intensity={1}
      idleIntensity={0.4}
      shineSize={12}
      shineFade={36}
      thickness={1.25}
      glow={0.95}
      followMouse
      proximity={240}
      onClick={handleClick}
      className={className}
      {...themeProps}
      {...rest}
    >
      {children}
    </SpecularButton>
  );
}
