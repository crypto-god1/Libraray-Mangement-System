import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Books from './pages/Books';
import Users from './pages/Users';
import Chatbot from './components/Chatbot';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <header className="header">
          <div className="search-bar">
            {/* Future global search can go here */}
          </div>
          <div className="user-profile">
            <div className="badge badge-primary">Admin</div>
          </div>
        </header>

        <div className="page-container">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/books" element={<Books />} />
            <Route path="/users" element={<Users />} />
          </Routes>
        </div>
      </main>
      <Chatbot />
    </div>
  );
}

export default App;
