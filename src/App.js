import React from 'react';
import Sidebar from './components/Sidebar';
import OwlPanel from './components/OwlPanel';
import FoxPanel from './components/FoxPanel';
import BearPanel from './components/BearPanel';
import RightPanel from './components/RightPanel';
import './App.css';

function App() {
  return (
    <div className="app">
      <Sidebar />
      <div className="panels">
        <OwlPanel />
        <FoxPanel />
        <BearPanel />
      </div>
      <RightPanel />
    </div>
  );
}

export default App;
