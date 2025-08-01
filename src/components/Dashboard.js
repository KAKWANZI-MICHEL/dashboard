import React from 'react';
import StatsCard from './StatsCard';
import RecentActivity from './RecentActivity';
import ClientTable from './ClientTable';
import ServiceChart from './ServiceChart';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Dashboard Overview</h2>
        <div className="date-range">
          <select>
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
            <option>Last year</option>
          </select>
        </div>
      </div>

      <div className="stats-grid">
        <StatsCard 
          title="Total Clients" 
          value="48" 
          icon="fas fa-users" 
          change="12" 
          positive={true} 
        />
        <StatsCard 
          title="Active Projects" 
          value="24" 
          icon="fas fa-project-diagram" 
          change="5" 
          positive={true} 
        />
        <StatsCard 
          title="Revenue" 
          value="$142K" 
          icon="fas fa-dollar-sign" 
          change="8" 
          positive={true} 
        />
        <StatsCard 
          title="Support Tickets" 
          value="16" 
          icon="fas fa-ticket-alt" 
          change="15" 
          positive={false} 
        />
      </div>

      <div className="main-grid">
        <div className="chart-section">
          <ServiceChart />
        </div>
        <div className="activity-section">
          <RecentActivity />
        </div>
      </div>

      <div className="table-section">
        <ClientTable />
      </div>
    </div>
  );
};

export default Dashboard;