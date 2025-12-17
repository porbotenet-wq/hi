import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ContractorView from './ContractorView';
import ManagerDashboard from './ManagerDashboard';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        <nav className="bg-white border-b p-4 mb-4 flex gap-4 shadow-sm">
          <Link to="/" className="font-bold text-blue-600">Home</Link>
          <Link to="/contractor">Contractor (Mobile)</Link>
          <Link to="/manager">Manager (Dash)</Link>
        </nav>

        <Routes>
          <Route path="/" element={<div className="p-4">Select a role above to start demo.</div>} />
          <Route path="/contractor" element={<ContractorView />} />
          <Route path="/manager" element={<ManagerDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
