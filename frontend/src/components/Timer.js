import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Timer({ fetchSessions }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [startTime, setStartTime] = useState(null);
  const [elapsed, setElapsed] = useState(0); // seconds
  const [timerInterval, setTimerInterval] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  // Start or Stop button toggle
  const toggleTimer = async () => {
    if (!isRunning) {
      // Start
      setStartTime(new Date());
      setElapsed(0);
      const interval = setInterval(() => {
        setElapsed(prev => prev + 1);
      }, 1000);
      setTimerInterval(interval);
      setIsRunning(true);
    } else {
      // Stop
      clearInterval(timerInterval);
      const endTime = new Date();
      const token = localStorage.getItem('token');
      try {
        await axios.post(
          'http://127.0.0.1:5001/api/sessions',
          {
            title,
            description,
            start_time: startTime.toISOString(),
            end_time: endTime.toISOString()
          },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert('Session logged!');
        setTitle('');
        setDescription('');
        setElapsed(0);
        fetchSessions(); // refresh session list
      } catch (err) {
        console.log(err);
      }
      setIsRunning(false);
    }
  };

  return (
    <div>
      <h3>Study Timer</h3>
      <input
        placeholder="Session Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <input
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
      <div style={{ margin: '10px 0', fontSize: '24px' }}>
        Time Elapsed: {Math.floor(elapsed / 60)}:{('0' + (elapsed % 60)).slice(-2)}
      </div>
      <button onClick={toggleTimer}>{isRunning ? 'Stop' : 'Start'}</button>
    </div>
  );
}

export default Timer;