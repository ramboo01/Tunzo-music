import React, { useState } from 'react';
import { 
  TbSearch, 
  TbBell, 
  TbMoon, 
  TbMenu, 
  TbUser,
  TbArrowLeft
} from 'react-icons/tb';
import './Navbar.css';

export default function Navbar() {
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  return (
    <nav className="navbar navbar-dark border-bottom border-secondary sticky-top px-3 py-0 align-items-center navbar-custom flex-shrink-0">
      <div className="container-fluid px-0 h-100 d-flex align-items-center justify-content-between">
        
        {isSearchExpanded ? (
          /* Mobile Search Expanded View */
          <div className="d-flex align-items-center w-100 animate-fade-in py-2">
            <button 
              className="btn btn-link text-light me-2 p-1 border-0"
              type="button"
              onClick={() => setIsSearchExpanded(false)}
              aria-label="Back"
            >
              <TbArrowLeft className="fs-3" />
            </button>
            <div className="input-group search-input-group flex-grow-1">
              <span className="input-group-text bg-dark border-secondary text-secondary">
                <TbSearch className="fs-5" />
              </span>
              <input 
                type="text" 
                className="form-control bg-dark border-secondary text-light shadow-none" 
                placeholder="Search artists, songs, albums..." 
                aria-label="Search"
                autoFocus
              />
            </div>
          </div>
        ) : (
          /* Normal Navbar View */
          <>
            {/* Left Section: Mobile Hamburger Trigger & Logo/Brand Context */}
            <div className="d-flex align-items-center flex-shrink-0">
              {/* Hamburger button (Toggles Sidebar offcanvas on mobile/tablet viewports < 992px) */}
              <button 
                className="btn btn-link text-light d-lg-none me-2 p-1 border-0" 
                type="button" 
                data-bs-toggle="offcanvas" 
                data-bs-target="#sidebarMenu" 
                aria-controls="sidebarMenu"
                aria-label="Toggle navigation"
              >
                <TbMenu className="fs-3" />
              </button>
              
              {/* Mobile-only brand header */}
              <span className="navbar-brand fw-bold d-lg-none text-primary">Tunzo</span>
              
              {/* Desktop-only navigation area marker */}
              <span className="navbar-title fw-semibold d-none d-lg-inline-block text-white-50">
                Discover
              </span>
            </div>

            {/* Center Section: Flexible growing Search Bar (Desktop only) */}
            <div className="mx-md-4 mx-2 flex-grow-1 search-wrapper d-none d-lg-flex align-items-center">
              <div className="input-group search-input-group w-100">
                <span className="input-group-text bg-dark border-secondary text-secondary">
                  <TbSearch className="fs-5" />
                </span>
                <input 
                  type="text" 
                  className="form-control bg-dark border-secondary text-light shadow-none" 
                  placeholder="Search artists, songs, albums..." 
                  aria-label="Search"
                />
              </div>
            </div>

            {/* Right Section: Theme switch, notifications badge, user dropdown list */}
            <div className="d-flex align-items-center gap-2 gap-sm-3 flex-shrink-0">
              
              {/* Search Toggle Icon on Mobile only */}
              <button 
                className="btn btn-outline-secondary border-0 text-light rounded-circle p-2 d-flex d-lg-none align-items-center justify-content-center theme-btn" 
                onClick={() => setIsSearchExpanded(true)}
                aria-label="Toggle search input"
              >
                <TbSearch className="fs-5" />
              </button>

              {/* Theme Switcher Toggle Placeholder (Hidden on mobile < 576px) */}
              <button 
                className="btn btn-outline-secondary border-0 text-light rounded-circle p-2 d-none d-sm-flex align-items-center justify-content-center theme-btn" 
                aria-label="Toggle Theme"
              >
                <TbMoon className="fs-5" />
              </button>

              {/* Alert Notifications Button with active indicator badge (Hidden on mobile < 576px) */}
              <button 
                className="btn btn-outline-secondary border-0 text-light rounded-circle p-2 d-none d-sm-flex align-items-center justify-content-center position-relative notification-btn" 
                aria-label="Notifications"
              >
                <TbBell className="fs-5" />
                <span className="position-absolute top-0 start-100 translate-middle p-1 bg-primary border border-black rounded-circle">
                  <span className="visually-hidden">New alerts</span>
                </span>
              </button>

              {/* User Account Navigation Dropdown */}
              <div className="dropdown">
                <button 
                  className="btn btn-link p-0 border-0 d-flex align-items-center gap-2 text-decoration-none dropdown-toggle-custom" 
                  type="button" 
                  id="userProfileDropdown" 
                  data-bs-toggle="dropdown" 
                  aria-expanded="false"
                >
                  {/* User Initials Avatar Circle */}
                  <div className="avatar-circle bg-primary text-white fw-bold d-flex align-items-center justify-content-center border border-secondary shadow-sm">
                    U
                  </div>
                  <span className="text-light d-none d-sm-inline-block fw-medium small">
                    User Name
                  </span>
                </button>
                
                {/* Account Action Dropdown options (Bootstrap 5 Dark theme compatible) */}
                <ul 
                  className="dropdown-menu dropdown-menu-end dropdown-menu-dark bg-black border border-secondary shadow-lg py-2 mt-2" 
                  aria-labelledby="userProfileDropdown"
                >
                  <li>
                    <div className="px-3 py-2 border-bottom border-secondary text-secondary small">
                      Signed in as <strong className="text-light">user@tunzo.com</strong>
                    </div>
                  </li>
                  <li>
                    <a className="dropdown-item py-2 d-flex align-items-center gap-2" href="#profile">
                      <TbUser className="fs-5" /> Profile
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item py-2" href="#settings">Settings</a>
                  </li>
                  <li>
                    <hr className="dropdown-divider border-secondary" />
                  </li>
                  <li>
                    <a className="dropdown-item py-2 text-danger" href="#logout">Log Out</a>
                  </li>
                </ul>
              </div>
              
            </div>
          </>
        )}

      </div>
    </nav>
  );
}
