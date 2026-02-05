import './GlitchText.css';

/**
 * Texte avec effet glitch cyberpunk
 */
const GlitchText = ({ 
  children, 
  className = '',
  intensity = 'medium', // 'low', 'medium', 'high'
  hover = false,
  ...props 
}) => {
  return (
    <span 
      className={`glitch-text glitch-text--${intensity} ${hover ? 'glitch-text--hover' : ''} ${className}`}
      data-text={children}
      {...props}
    >
      {children}
    </span>
  );
};

export default GlitchText;
