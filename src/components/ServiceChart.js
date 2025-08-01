import React from 'react';
import './ServiceChart.css';

const ServiceChart = () => {
  const services = [
    { name: 'Web Development', value: 35, color: '#030200ff' },
    { name: 'Cloud Services', value: 25, color: '#331a08ff' },
    { name: 'Network Security', value: 20, color: '#573c10ff' },
    { name: 'IT Consulting', value: 15, color: '#745732ff' },
    { name: 'Mobile Apps', value: 5, color: '#a07c56ff' },
  ];

  const total = services.reduce((sum, service) => sum + service.value, 0);

  return (
    <div className="service-chart">
      <h2>Service Distribution</h2>
      <div className="chart-container">
        <div className="pie-chart">
          {services.map((service, index) => (
            <div
              key={index}
              className="pie-segment"
              style={{
                '--start': services.slice(0, index).reduce((sum, s) => sum + (s.value / total) * 360, 0),
                '--angle': (service.value / total) * 360,
                '--color': service.color
              }}
            ></div>
          ))}
          <div className="pie-center">
            <div className="center-text">
              <div className="total-value">{total}%</div>
              <div className="total-label">Total</div>
            </div>
          </div>
        </div>
        <div className="chart-legend">
          {services.map((service, index) => (
            <div key={index} className="legend-item">
              <div 
                className="legend-color" 
                style={{ backgroundColor: service.color }}
              ></div>
              <div className="legend-text">
                <span className="service-name">{service.name}</span>
                <span className="service-value">{service.value}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceChart;