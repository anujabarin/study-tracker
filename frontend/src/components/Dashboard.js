import React, { useState } from 'react';
import Timer from './Timer';
import SessionList from './SessionList';
import Summary from './Summary';

function Dashboard() {
  const [refresh, setRefresh] = useState(0);

  const refreshSessions = () => setRefresh(prev => prev + 1);

  return (
    <div>
      <h2>Dashboard</h2>
      <Timer fetchSessions={refreshSessions} />
      <SessionList refreshTrigger={refresh} />
      <Summary refreshTrigger={refresh} />
    </div>
  );
}

export default Dashboard;