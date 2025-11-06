import React from 'react';
import { useSidebar } from '../context/SidebarContext';
import './MenuButton.css';

const MenuButton = () => {
  const { toggleSidebar } = useSidebar();

  return (
    <button className="menu-button" onClick={toggleSidebar}>
      <svg viewBox="0 0 24 24" className="menu-icon">
        <g>
          <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
        </g>
      </svg>
    </button>
  );
};

export default MenuButton;

