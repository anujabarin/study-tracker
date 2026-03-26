import React from 'react';
import { Bar } from 'react-chartjs-2';
import 'chart.js/auto';

function ChartSummary({ sessions }) {
  // Sum hours per day
  const dataMap = {};
  sessions.forEach(s => {
    const day = s.start_time.split('T')[0];
    const start = new Date(s.start_time);
    const end = new Date(s.end_time);
    const hours = (end - start) / (1000 * 60 * 60);
    dataMap[day] = (dataMap[day] || 0) + hours;
  });

  const labels = Object.keys(dataMap);
  const data = {
    labels,
    datasets: [
      {
        label: 'Hours Studied',
        data: Object.values(dataMap),
        backgroundColor: 'rgba(75,192,192,0.6)'
      }
    ]
  };

  return (
    <div>
      <h3>Daily Study Summary</h3>
      <Bar data={data} />
    </div>
  );
}

export default ChartSummary;