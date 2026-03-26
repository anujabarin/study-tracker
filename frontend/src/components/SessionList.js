import React, { useState, useEffect } from 'react';
import axios from 'axios';

function SessionList({ refreshTrigger }) {
  const [sessions, setSessions] = useState([]);
  const token = localStorage.getItem('token');

  // Fetch sessions from backend
  const fetchSessions = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:5001/api/sessions', {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Add local editable fields for front-end editing
      const editableSessions = res.data.sessions.map(s => ({
        ...s,
        tempTitle: s.title,
        tempDescription: s.description
      }));
      setSessions(editableSessions || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, [refreshTrigger]);

  // Save changes to backend
  const saveSession = async (id) => {
    const session = sessions.find(s => s.id === id);
    try {
      await axios.put(
        `http://127.0.0.1:5001/api/sessions/${id}`,
        {
          title: session.tempTitle,
          description: session.tempDescription
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Session updated!');
      fetchSessions(); // refresh list after save
    } catch (err) {
      console.log(err);
    }
  };

  // Update local fields as user types
  const handleChange = (id, field, value) => {
    setSessions(prev =>
      prev.map(s => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  return (
    <div>
      <h3>Past Sessions (Editable)</h3>
      {sessions.map(session => (
        <div key={session.id} style={{ border: '1px solid gray', margin: '5px', padding: '5px' }}>
          <input
            style={{ width: '150px', marginRight: '10px' }}
            value={session.tempTitle}
            onChange={e => handleChange(session.id, 'tempTitle', e.target.value)}
          />
          <input
            style={{ width: '250px', marginRight: '10px' }}
            value={session.tempDescription}
            onChange={e => handleChange(session.id, 'tempDescription', e.target.value)}
          />
          <span>
            ({new Date(session.start_time).toLocaleTimeString()} - {new Date(session.end_time).toLocaleTimeString()})
          </span>
          <button style={{ marginLeft: '10px' }} onClick={() => saveSession(session.id)}>Save</button>
        </div>
      ))}
    </div>
  );
}

export default SessionList;