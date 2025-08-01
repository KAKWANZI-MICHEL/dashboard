// import React from 'react';
// import './Header.css';

// const Header = ({ onMenuClick }) => {
//   return (
//     <header className="dashboard-header">
//       <div className="header-left">
//         <button className="menu-toggle" onClick={onMenuClick}>
//           <i className="fas fa-bars"></i>
//         </button>
//         <h1>Kelznet Tech Solutions</h1>
//       </div>
//       <div className="header-right">
//         <div className="notification-icon">
//           <i className="fas fa-bell"></i>
//           <span className="notification-badge">3</span>
//         </div>
//         <div className="user-profile">
//           <img src={home_page} 
//           alt="User" />
//           <span>Admin</span>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;





// src/components/Header.js
import React from 'react';
import './Header.css';

// Example user avatar (replace with your actual image path or import)
import userAvatar from './home_page.png'; // ✅ Update path as needed

const Header = ({ onMenuClick }) => {
  return (
    <header className="dashboard-header">
      {/* Left: Menu Toggle + Logo/Title */}
      <div className="header-left">
        <button className="menu-toggle" onClick={onMenuClick} aria-label="Toggle Menu">
          <i className="fas fa-bars"></i>
        </button>
        <h1>Kelznet Tech Solutions</h1>
      </div>

      {/* Right: Notifications + User Profile */}
      <div className="header-right">
        {/* Notifications */}
        <button className="notification-icon" aria-label="Notifications">
          <i className="fas fa-bell"></i>
          <span className="notification-badge">3</span>
        </button>

        {/* User Profile */}
        <div className="user-profile">
          <img src={userAvatar} alt="Admin User" />
          <span className="username">Admin</span>
          <i className="fas fa-chevron-down profile-arrow"></i>
        </div>
      </div>
    </header>
  );
};

export default Header;