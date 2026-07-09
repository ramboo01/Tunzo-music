import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  TbHome, 
  TbCompass, 
  TbSearch, 
  TbUsers, 
  TbDisc, 
  TbPlaylist, 
  TbHeart, 
  TbHistory, 
  TbUser, 
  TbSettings 
} from 'react-icons/tb';
import './Sidebar.css';

// Reusable navigation configuration grouping the layout sections
const navGroups = [
  {
    title: 'Menu',
    items: [
      { label: 'Home', path: '/home', icon: TbHome },
      { label: 'Browse', path: '/browse', icon: TbCompass },
      { label: 'Search', path: '/search', icon: TbSearch },
    ],
  },
  {
    title: 'My Library',
    items: [
      { label: 'Artists', path: '/artists', icon: TbUsers },
      { label: 'Albums', path: '/albums', icon: TbDisc },
      { label: 'Playlists', path: '/playlist', icon: TbPlaylist },
      { label: 'Favorites', path: '/favorites', icon: TbHeart },
      { label: 'Recently Played', path: '/recently-played', icon: TbHistory },
    ],
  },
  {
    title: 'General',
    items: [
      { label: 'Profile', path: '/profile', icon: TbUser },
      { label: 'Settings', path: '/settings', icon: TbSettings },
    ],
  },
];

export default function Sidebar() {
  return (
    <aside 
      className="offcanvas-lg offcanvas-start bg-black border-end border-secondary flex-shrink-0 sidebar-container" 
      tabIndex="-1" 
      id="sidebarMenu" 
      aria-labelledby="sidebarMenuLabel"
    >
      {/* Offcanvas Drawer Header (Visible on mobile/tablet viewports only) */}
      <div className="offcanvas-header border-bottom border-secondary d-lg-none py-3 px-4">
        <div className="d-flex align-items-center">
          <span className="fs-3 fw-bold text-primary tracking-wider">Tunzo</span>
        </div>
        <button 
          type="button" 
          className="btn-close btn-close-white" 
          data-bs-dismiss="offcanvas" 
          data-bs-target="#sidebarMenu" 
          aria-label="Close"
        ></button>
      </div>
      
      {/* Sidebar Content Scroll Area */}
      <div className="offcanvas-body d-flex flex-column p-4 h-100 justify-content-between overflow-y-auto custom-scrollbar">
        <div className="w-100">
          
          {/* Brand/Logo Header (Visible only on desktop viewports) */}
          <div className="d-none d-lg-flex align-items-center mb-4 ps-2">
            <span className="fs-3 fw-bold text-primary tracking-wider">Tunzo</span>
          </div>
          
          {/* Navigation Groups Layout */}
          {navGroups.map((group, groupIdx) => (
            <div key={groupIdx} className="mb-4">
              
              {/* Group Title Header */}
              <h6 className="sidebar-group-title text-uppercase text-secondary fw-bold mb-3 ps-2 tracking-widest">
                {group.title}
              </h6>
              
              {/* Navigation Link List */}
              <ul className="nav flex-column gap-1">
                {group.items.map((item, itemIdx) => {
                  const IconComponent = item.icon;
                  return (
                    <li key={itemIdx} className="nav-item">
                      <NavLink 
                        to={item.path} 
                        className={({ isActive }) => 
                          `nav-link sidebar-nav-link d-flex align-items-center px-3 py-2.5 rounded-3 text-secondary ${
                            isActive ? 'active-link' : ''
                          }`
                        }
                      >
                        <IconComponent className="nav-icon me-3 fs-5" />
                        <span className="nav-label fw-medium">{item.label}</span>
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
              
            </div>
          ))}
          
        </div>
        
        {/* Sidebar Footer details */}
        <div className="ps-2 mt-4">
          <div className="text-secondary small">v1.0.0</div>
        </div>
        
      </div>
    </aside>
  );
}
