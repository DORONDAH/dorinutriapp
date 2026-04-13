import React from 'react';
import Dashboard from './components/Dashboard';

function App() {
  const consumed = { calories: 1200, protein: 90, carbs: 120, fat: 40 };
  const targets = { calories: 2000, protein: 150, carbs: 200, fat: 60 };

  return (
    <div className="min-h-screen bg-gray-50">
      <Dashboard consumed={consumed} targets={targets} />
    </div>
  );
}

export default App;
