// import React from 'react';
// import './Sidebar.css';
// import { Link, useLocation } from 'react-router-dom';

// const Sidebar = ({ isOpen, onClose }) => {
//   return (
//     <div className={`sidebar ${isOpen ? 'open' : ''}`}>
//       <div className="sidebar-header">
//         <h2>Kelznet Admin</h2>
//         <button className="close-btn" onClick={onClose}>
//           <i className="fas fa-times"></i>
//         </button>
//       </div>
      
//       <nav className="sidebar-nav">
//         <ul>
//           <li className="active">
//             <i className="fas fa-tachometer-alt"></i>
//             <span>Dashboard</span>
//           </li>
//           <li>
//             <i className="fas fa-users"></i>
//             <span>Clients</span>
//           </li>
//           <li>
//             <i className="fas fa-laptop-code"></i>
//             <span>Services</span>
//           </li>
//           <li>
//             <i className="fas fa-project-diagram"></i>
//             <span>Projects</span>
//           </li>
//           <li>
//             <i className="fas fa-chart-line"></i>
//             <span>Analytics</span>
//           </li>
//           <li>
//             <i className="fas fa-cog"></i>
//             <span>Settings</span>
//           </li>
//           <li>
//             <i className="fas fa-question-circle"></i>
//             <span>Support</span>
//           </li>
//         </ul>
//       </nav>
      
//       <div className="sidebar-footer">
//         <p>© 2023 Kelznet Tech Solutions</p>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;

// src/components/Sidebar.js
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();

  // Helper to check if the current route matches the link
  const isActive = (path) => {
    return location.pathname === path;
  };

  // Close sidebar after navigation (important for mobile)
  const handleLinkClick = () => {
    if (onClose) onClose();
  };

  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      {/* Header with Close Button */}
      <div className="sidebar-header">
        <h2>Kelznet Admin</h2>
        <button className="close-btn" onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="sidebar-nav">
        <ul>
          <li className={isActive('/dashboard') ? 'active' : ''}>
            <Link to="/dashboard" onClick={handleLinkClick}>
              <i className="fas fa-tachometer-alt"></i>
              <span>Dashboard</span>
            </Link>
          </li>
          <li className={isActive('/clients') ? 'active' : ''}>
            <Link to="/clients" onClick={handleLinkClick}>
              <i className="fas fa-users"></i>
              <span>Clients</span>
            </Link>
          </li>
          <li className={isActive('/services') ? 'active' : ''}>
            <Link to="/services" onClick={handleLinkClick}>
              <i className="fas fa-plug"></i>
              <span>Services</span>
            </Link>
          </li>
          <li className={isActive('/projects') ? 'active' : ''}>
            <Link to="/projects" onClick={handleLinkClick}>
              <i className="fas fa-project-diagram"></i>
              <span>Projects</span>
            </Link>
          </li>
          <li className={isActive('/analytics') ? 'active' : ''}>
            <Link to="/analytics" onClick={handleLinkClick}>
              <i className="fas fa-chart-line"></i>
              <span>Analysis</span>
            </Link>
          </li>
          <li className={isActive('/settings') ? 'active' : ''}>
            <Link to="/settings" onClick={handleLinkClick}>
              <i className="fas fa-cog"></i>
              <span>Settings</span>
            </Link>
          </li>
          <li className={isActive('/support') ? 'active' : ''}>
            <Link to="/support" onClick={handleLinkClick}>
              <i className="fas fa-question-circle"></i>
              <span>Support</span>
            </Link>
          </li>
        </ul>
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <p>&copy; 2025 Kelznet Tech Solutions</p>
      </div>
    </div>
  );
};

export default Sidebar;
