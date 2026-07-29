import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiChevronRight, FiHome } from 'react-icons/fi';

const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(x => x);

  // Capitalize utility
  const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  return (
    <nav className="breadcrumb">
      <div className="breadcrumb__item">
        <Link to="/" className="breadcrumb__link">
          <FiHome size={14} />
        </Link>
      </div>
      
      {pathnames.map((value, index) => {
        const last = index === pathnames.length - 1;
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;

        return (
          <React.Fragment key={to}>
            <span className="breadcrumb__sep"><FiChevronRight size={14} /></span>
            <div className="breadcrumb__item">
              {last ? (
                <span>{capitalize(value.replace(/-/g, ' '))}</span>
              ) : (
                <Link to={to} className="breadcrumb__link">
                  {capitalize(value.replace(/-/g, ' '))}
                </Link>
              )}
            </div>
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumb;
