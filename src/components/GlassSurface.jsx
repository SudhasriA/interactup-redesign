import './GlassSurface.css';

const GlassSurface = ({
  children,
  width = 'auto',
  height = 'auto',
  borderRadius = 16,
  backgroundOpacity = 0.1,
  className = '',
  style = {},
}) => {
  const containerStyle = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
    borderRadius: `${borderRadius}px`,
    background: 'var(--glass-bg)',
    border: '1px solid var(--glass-border)',
    boxShadow: 'var(--glass-highlight), var(--glass-shadow)',
    backdropFilter: 'blur(14px)',
    WebkitBackdropFilter: 'blur(14px)',
    opacity: backgroundOpacity > 0 ? 1 : undefined,
    ...style,
  };

  return (
    <div className={`glass-surface ${className}`} style={containerStyle}>
      <div className="glass-surface__content">{children}</div>
    </div>
  );
};

export default GlassSurface;
