import './SpecularButton.css';

const SpecularButton = ({
  children,
  onClick,
  type = 'button',
  disabled = false,
  size = 'md',
  radius = 18,
  tint = '#ffffff',
  tintOpacity = 0.08,
  blur = 10,
  textColor = '#f5f5f5',
  lineColor = '#93c5fd',
  baseColor = '#475569',
  className = '',
  style,
  // Accept legacy WebGL props without forwarding to DOM
  intensity: _intensity,
  idleIntensity: _idleIntensity,
  shineSize: _shineSize,
  ...rest
}) => {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`specular-button specular-button--${size}${className ? ` ${className}` : ''}`}
      style={{
        '--sb-radius': `${radius}px`,
        '--sb-tint': tint,
        '--sb-tint-opacity': tintOpacity,
        '--sb-blur': `${blur}px`,
        '--sb-text-color': textColor,
        '--sb-line-color': lineColor,
        '--sb-base-color': baseColor,
        ...style,
      }}
      {...rest}
    >
      <span className="specular-button__label">{children}</span>
    </button>
  );
};

export default SpecularButton;
