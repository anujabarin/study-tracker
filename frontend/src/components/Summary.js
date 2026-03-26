import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

function Summary({ refreshTrigger }) {
  const [sessions, setSessions] = useState([]);
  const [chartData, setChartData] = useState([]);
  const token = localStorage.getItem('token');

  const fetchSessions = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:5001/api/sessions', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSessions(res.data.sessions || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, [refreshTrigger]);

  useEffect(() => {
    // Convert sessions into daily total minutes
    const dataMap = {};
    sessions.forEach(s => {
      const day = new Date(s.start_time).toLocaleDateString();
      const start = new Date(s.start_time);
      const end = new Date(s.end_time);
      const minutes = (end - start) / 1000 / 60;
      if (!dataMap[day]) dataMap[day] = 0;
      dataMap[day] += minutes;
    });
    const dataArray = Object.keys(dataMap).map(day => ({ day, minutes: Math.round(dataMap[day]) }));
    setChartData(dataArray);
  }, [sessions]);

  return (
    <div>
      <h3>Study Summary (Daily)</h3>
      <BarChart width={600} height={300} data={chartData}>
        <CartesianGrid stroke="#ccc" />
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="minutes" fill="#8884d8" />
      </BarChart>
    </div>
  );
}

export default Summary;