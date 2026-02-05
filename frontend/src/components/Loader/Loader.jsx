import "./Loader.css";

const VARIANTS = {
  spinner: "loader--spinner",
  dots: "loader--dots",
  pulse: "loader--pulse",
  bars: "loader--bars",
};

const SIZES = {
  sm: "loader--sm",
  md: "loader--md",
  lg: "loader--lg",
};

export default function Loader({ 
  variant = "spinner", 
  size = "md", 
  text = "",
  fullScreen = false,
  className = "" 
}) {
  const wrapperClass = fullScreen ? "loader-fullscreen" : "";
  const loaderClass = `loader ${VARIANTS[variant]} ${SIZES[size]} ${className}`;

  const content = (
    <div className={loaderClass}>
      {variant === "spinner" && <div className="loader__circle" />}
      {variant === "dots" && (
        <>
          <span className="loader__dot" />
          <span className="loader__dot" />
          <span className="loader__dot" />
        </>
      )}
      {variant === "pulse" && <div className="loader__pulse" />}
      {variant === "bars" && (
        <>
          <span className="loader__bar" />
          <span className="loader__bar" />
          <span className="loader__bar" />
          <span className="loader__bar" />
        </>
      )}
      {text && <span className="loader__text">{text}</span>}
    </div>
  );

  if (fullScreen) {
    return <div className={wrapperClass}>{content}</div>;
  }

  return content;
}

export function PageLoader({ text = "Chargement..." }) {
  return (
    <div className="page-loader">
      <div className="page-loader__content">
        <div className="page-loader__logo">DJ</div>
        <Loader variant="bars" size="lg" />
        <p className="page-loader__text">{text}</p>
      </div>
    </div>
  );
}
