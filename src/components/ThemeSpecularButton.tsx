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
          tint: '#F5F6F8',
          tintOpacity: 0.94,
          textColor: '#07080B',
          lineColor: '#E2C799',
          baseColor: '#A9B0B8',
          blur: 8,
        }
      : {
          tint: '#1E2229',
          tintOpacity: 0.55,
          textColor: '#F5F6F8',
          lineColor: '#E2C799',
          baseColor: '#4A5563',
          blur: 10,
        }
    : isPrimary
      ? {
          tint: '#3D2624',
          tintOpacity: 0.95,
          textColor: '#FAF5ED',
          lineColor: '#F2D8D5',
          baseColor: '#B4726A',
          blur: 8,
        }
      : {
          tint: '#FAF5ED',
          tintOpacity: 0.55,
          textColor: '#3D2624',
          lineColor: '#B4726A',
          baseColor: '#C88A82',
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
