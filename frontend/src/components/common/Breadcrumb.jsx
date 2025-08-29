import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';
import { capitalizeWords } from '../../utils/formatters';
import '../index.css';

const Breadcrumb = () => {
  const location = useLocation();
  
  // Split the pathname into segments and filter out empty ones
  const pathnames = location.pathname.split('/').filter((x) => x);

  // Generate breadcrumb items
  const crumbs = [
    { path: '/', label: 'Home' },
    ...pathnames.map((segment, index) => {
      const path = `/${pathnames.slice(0, index + 1).join('/')}`;
      return {
        path,
        label: capitalizeWords(segment.replace(/-/g, ' ')),
      };
    }),
  ];

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ul className="breadcrumb-list">
        {crumbs.map((crumb, index) => (
          <li key={crumb.path} className="breadcrumb-item">
            {index < crumbs.length - 1 ? (
              <>
                <Link to={crumb.path} className="breadcrumb-link">
                  {crumb.label}
                </Link>
                <FiChevronRight className="breadcrumb-separator" />
              </>
            ) : (
              <span className="breadcrumb-current" aria-current="page">
                {crumb.label}
              </span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Breadcrumb;