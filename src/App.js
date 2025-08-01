// import React, { useState } from 'react';
// import Header from './components/Header';
// import Sidebar from './components/Sidebar';
// import Dashboard from './components/Dashboard';
// import { Route } from 'react-router-dom';
// import Analysis from './components/Analysis';
// import './App.css';

// function App() {
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   return (
//     <div className="app">
//       <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
//       <div className={`main-content ${sidebarOpen ? 'shifted' : ''}`}>
//         <Header onMenuClick={() => setSidebarOpen(true)} />
//         <Dashboard />
//       </div>
//       <Route path="/analysis" element={<Analysis />} />
//     </div>
//   );
// }

// export default App;

// src/App.js
// import React, { useState } from 'react';
// import { Routes, Route } from 'react-router-dom';

// // Components
// import Header from './components/Header';
// import Sidebar from './components/Sidebar';
// import Dashboard from './components/Dashboard';
// import Analysis from './components/Analysis'; // Make sure this file exists

// function App() {
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   return (
//     <div className="app">
//       {/* Sidebar */}
//       <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

//       {/* Main Content */}
//       <main className={`main-content ${sidebarOpen ? 'shifted' : ''}`}>
//         <Header onMenuClick={() => setSidebarOpen(true)} />

//         {/* Proper Routes */}
//         <Routes>
//           <Route path="/" element={<Dashboard />} />
//           <Route path="/dashboard" element={<Dashboard />} />
//           <Route path="/analysis" element={<Analysis />} />
//           {/* Add other routes here */}
//         </Routes>
//       </main>
//     </div>
//   );
// }

// export default App;



// src/App.js
import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

// Components
import Header from './components/Header';
import Sidebar from './components/Sidebar';

// Pages (Recommended: Keep route targets in a /pages folder)
import Dashboard from './components/Dashboard';
import Analysis from './components/Analysis';
import Client from './components/Client';
import Service from './components/Service';
import Projects from './components/Projects';
import Settings from './components/Settings';
import Support from './components/Support';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app">
      {/* Sidebar (always rendered, hidden when closed) */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <main className={`main-content ${sidebarOpen ? 'shifted' : ''}`}>
        {/* Header with Menu Button */}
        <Header onMenuClick={() => setSidebarOpen(true)} />

        {/* Router: Renders the correct page based on URL */}
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/analysis" element={<Analysis />} />
          <Route path="/client" element={<Client />} />
          <Route path="/service" element={<Service />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/support" element={<Support />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;