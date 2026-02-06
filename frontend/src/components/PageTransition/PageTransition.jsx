import './PageTransition.css';

/**
 * Animation de transition entre pages
 */
const PageTransition = ({ children, isVisible }) => {
  return (
    <div className={`page-transition ${isVisible ? 'visible' : ''}`}>
      <div className="page-transition__overlay">
        <div className="page-transition__bar page-transition__bar--1" />
        <div className="page-transition__bar page-transition__bar--2" />
        <div className="page-transition__bar page-transition__bar--3" />
        <div className="page-transition__bar page-transition__bar--4" />
        <div className="page-transition__bar page-transition__bar--5" />
      </div>
      {children}
    </div>
  );
};

export default PageTransition;
