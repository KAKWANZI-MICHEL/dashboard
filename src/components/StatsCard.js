import React from 'react';
import './StatsCard.css';

const StatsCard = ({ title, value, icon, change, positive }) => {
  return (
    <div className="stats-card">
      <div className="stats-header">
        <h3>{title}</h3>
        <div className={`icon ${positive ? 'positive' : 'negative'}`}>
          <i className={icon}></i>
        </div>
      </div>
      <div className="stats-body">
        <div className="value">{value}</div>
        <div className={`change ${positive ? 'positive' : 'negative'}`}>
          {positive ? '+' : ''}{change}% from last month
        </div>
      </div>
    </div>
  );
};

export default StatsCard;