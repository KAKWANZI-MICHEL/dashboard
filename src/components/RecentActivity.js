import React from 'react';
import './RecentActivity.css';

const RecentActivity = () => {
  const activities = [
    { id: 1, user: 'John Doe', action: 'Created new project', time: '2 minutes ago', type: 'project' },
    { id: 2, user: 'Jane Smith', action: 'Updated client profile', time: '15 minutes ago', type: 'client' },
    { id: 3, user: 'Mike Johnson', action: 'Completed server maintenance', time: '1 hour ago', type: 'maintenance' },
    { id: 4, user: 'Sarah Williams', action: 'Submitted support ticket', time: '2 hours ago', type: 'support' },
    { id: 5, user: 'David Brown', action: 'Deployed new website', time: '3 hours ago', type: 'deployment' },
  ];

  const getActivityIcon = (type) => {
    switch(type) {
      case 'project': return 'fas fa-project-diagram';
      case 'client': return 'fas fa-user';
      case 'maintenance': return 'fas fa-wrench';
      case 'support': return 'fas fa-ticket-alt';
      case 'deployment': return 'fas fa-rocket';
      default: return 'fas fa-circle';
    }
  };

  const getActivityColor = (type) => {
    switch(type) {
      case 'project': return '#241202ff';
      case 'client': return '#301b03ff';
      case 'maintenance': return '#3b1e07ff';
      case 'support': return '#462408ff';
      case 'deployment': return '#553613ff';
      default: return '#70451dff';
    }
  };

  return (
    <div className="recent-activity">
      <div className="activity-header">
        <h2>Recent Activity</h2>
        <button className="view-all">View All</button>
      </div>
      <div className="activity-list">
        {activities.map(activity => (
          <div key={activity.id} className="activity-item">
            <div className="activity-icon" style={{ backgroundColor: getActivityColor(activity.type) }}>
              <i className={getActivityIcon(activity.type)}></i>
            </div>
            <div className="activity-content">
              <p><strong>{activity.user}</strong> {activity.action}</p>
              <span className="activity-time">{activity.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;