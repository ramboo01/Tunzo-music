import React from 'react';
import { Outlet } from 'react-router-dom';
import './MainLayout.css';

export default function MainLayout() {
  return (
    <div className="d-flex flex-column vh-100 overflow-hidden bg-dark text-light">
      
      {/* Middle Workspace: Sidebar & Main Content */}
      <div className="d-flex flex-row flex-grow-1 overflow-hidden">
        
        {/* Responsive Left Sidebar */}
        {/* On desktop (>= 992px), it's a fixed sidebar. On mobile/tablet (< 992px), it acts as an offcanvas. */}
        <aside 
          className="offcanvas-lg offcanvas-start bg-black border-end border-secondary flex-shrink-0 sidebar-container" 
          tabIndex="-1" 
          id="sidebarMenu" 
          aria-labelledby="sidebarMenuLabel"
        >
          {/* Offcanvas Header (Visible only on mobile/tablet viewport sizes) */}
          <div className="offcanvas-header border-bottom border-secondary d-lg-none">
            <h5 className="offcanvas-title" id="sidebarMenuLabel">Tunzo Menu</h5>
            <button 
              type="button" 
              className="btn-close btn-close-white" 
              data-bs-dismiss="offcanvas" 
              data-bs-target="#sidebarMenu" 
              aria-label="Close"
            ></button>
          </div>
          
          {/* Sidebar Navigation/Body Content */}
          <div className="offcanvas-body d-flex flex-column p-4 h-100 justify-content-between">
            <div className="w-100">
              {/* Logo / Brand Header */}
              <div className="fs-3 fw-bold mb-4 text-primary">Tunzo</div>
              
              {/* Sidebar Placeholder */}
              <div className="p-3 border border-dashed border-secondary rounded text-center text-muted">
                <span className="d-block fw-semibold text-uppercase small mb-2">Sidebar</span>
                <span>Sidebar UI Placeholder</span>
              </div>
            </div>
            
            {/* Version/Footer details in sidebar */}
            <div className="text-muted small">v1.0.0</div>
          </div>
        </aside>
        
        {/* Right Content Area: Navbar & Scrollable Content */}
        <div className="d-flex flex-column flex-grow-1 overflow-hidden">
          
          {/* Top Navbar: Sticky at the top of content area */}
          <nav className="navbar navbar-dark bg-black border-bottom border-secondary sticky-top px-3 py-2 flex-shrink-0">
            <div className="container-fluid px-0">
              
              {/* Sidebar Mobile Toggle Button (Visible only on < 992px screen sizes) */}
              <button 
                className="btn btn-outline-light d-lg-none me-3" 
                type="button" 
                data-bs-toggle="offcanvas" 
                data-bs-target="#sidebarMenu" 
                aria-controls="sidebarMenu"
                aria-label="Toggle navigation"
              >
                <span className="navbar-toggler-icon"></span>
              </button>
              
              {/* Navbar Content Layout */}
              <div className="d-flex align-items-center justify-content-between w-100">
                <div className="navbar-brand fw-semibold">Navbar</div>
                
                {/* Navbar Placeholder */}
                <div className="p-2 border border-dashed border-secondary rounded text-muted">
                  Navbar UI Placeholder
                </div>
              </div>
              
            </div>
          </nav>
          
          {/* Main Scrollable Content Area */}
          <main className="flex-grow-1 overflow-auto custom-scrollbar bg-dark d-flex flex-column">
            <div className="container-fluid p-4 flex-grow-1 d-flex flex-column">
              
              {/* Outlet/Main Content View */}
              <div className="flex-grow-1">
                <div className="p-5 mb-4 bg-secondary bg-opacity-10 rounded-3 border border-secondary text-center">
                  <h2 className="display-6 fw-bold">Outlet</h2>
                  <p className="lead text-muted">
                    This section will load the active page component dynamically using React Router's Outlet.
                  </p>
                  
                  <div className="mt-4 p-3 bg-dark border border-secondary rounded">
                    <Outlet />
                  </div>
                </div>
              </div>
              
              {/* Footer Placeholder (Optional) */}
              <footer className="py-4 border-top border-secondary text-center text-muted mt-auto">
                <div className="fw-semibold">Footer</div>
                <small className="d-block mt-1">© {new Date().getFullYear()} Tunzo Music. All rights reserved.</small>
              </footer>
              
            </div>
          </main>
          
        </div>
        
      </div>
      
      {/* Bottom Music Player: Fixed position bar */}
      <div className="bg-black border-top border-secondary py-3 px-4 flex-shrink-0 z-3">
        {/* Music Player Placeholder */}
        <div className="d-flex align-items-center justify-content-between">
          <div className="fw-semibold">Music Player</div>
          
          <div className="p-2 border border-dashed border-secondary rounded text-muted w-50 text-center">
            Music Player UI Placeholder
          </div>
          
          <div className="text-muted small">0:00 / 0:00</div>
        </div>
      </div>
      
    </div>
  );
}
