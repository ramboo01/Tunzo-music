import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';
import PlayerBar from '../components/player/PlayerBar';
import './MainLayout.css';

export default function MainLayout() {
  return (
    <div className="d-flex flex-column vh-100 overflow-hidden bg-dark text-light">
      
      {/* Middle Workspace: Sidebar & Main Content */}
      <div className="d-flex flex-row flex-grow-1 overflow-hidden">
        
        {/* Actual Sidebar Navigation (with responsive offcanvas drawer built-in) */}
        <Sidebar />
        
        {/* Right Content Area: Navbar & Scrollable Content */}
        <div className="d-flex flex-column flex-grow-1 overflow-hidden">
          
          {/* Actual Header Navbar (sticky top) */}
          <Navbar />
          
          {/* Main Scrollable Content Area */}
          <main className="flex-grow-1 overflow-auto custom-scrollbar bg-dark d-flex flex-column">
            <div className="container-fluid p-4 flex-grow-1 d-flex flex-column">
              
              {/* Outlet/Main Content View (No placeholder container wrapper) */}
              <div className="flex-grow-1">
                <Outlet />
              </div>
              
              {/* Footer Placeholder (Optional) */}
              <footer className="py-4 border-top border-secondary text-center text-secondary mt-auto">
                <div className="fw-semibold">Footer</div>
                <small className="d-block mt-1">© {new Date().getFullYear()} Tunzo Music. All rights reserved.</small>
              </footer>
              
            </div>
          </main>
          
        </div>
        
      </div>
      
      {/* Bottom Music Player Bar */}
      <PlayerBar />
      
    </div>
  );
}

