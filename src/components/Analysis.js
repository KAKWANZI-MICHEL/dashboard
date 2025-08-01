// src/pages/Analytics.js
import React from 'react';
import './Analysis.css';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import './Analysis.css';

// Register required components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Analysis= () => {
  // Data for Revenue (Line Chart)
  const lineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Revenue (in $K)',
        data: [80, 95, 110, 125, 130, 142],
        borderColor: '#3498db',
        backgroundColor: 'rgba(52, 152, 219, 0.2)',
        tension: 0.3,
        fill: true,
        borderWidth: 2
      }
    ]
  };

  // Data for Clients & Projects (Bar Chart)
  const barData = {
    labels: ['Clients', 'Projects', 'Support Tickets', 'Active Services'],
    datasets: [
      {
        label: 'Count',
        data: [48, 24, 16, 7],
        backgroundColor: '#9b59b6',
        borderRadius: 6
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Business Performance Overview'
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  return (
    <div className="analysis-page">
      <h2>📈 Analysis & Insights</h2>
      <p>Track key performance metrics over time.</p>

      <div className="chart-container">
        <div className="chart-box">
          <h3>Monthly Revenue Growth</h3>
          <Line data={lineData} options={options} />
        </div>

        <div className="chart-box">
          <h3>Current Business Stats</h3>
          <Bar data={barData} options={options} />
        </div>
      </div>
    </div>
  );
};

export default Analysis;