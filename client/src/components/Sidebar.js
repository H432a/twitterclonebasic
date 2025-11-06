import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSidebar } from '../context/SidebarContext';
import './Sidebar.css';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const { isOpen, closeSidebar } = useSidebar();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleLinkClick = () => {
    closeSidebar();
  };

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={closeSidebar}></div>
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-content">
        <Link to="/home" className="sidebar-logo">
          <svg viewBox="0 0 24 24" className="logo-icon">
            <g>
              <path d="M23.643 4.937c-.835.37-1.732.62-2.675.733.962-.576 1.7-1.49 2.048-2.578-.9.534-1.897.922-2.958 1.13-.85-.904-2.06-1.47-3.4-1.47-2.572 0-4.658 2.086-4.658 4.66 0 .364.042.718.12 1.06-3.873-.195-7.304-2.05-9.602-4.868-.4.69-.63 1.49-.63 2.342 0 1.616.823 3.043 2.072 3.878-.764-.025-1.482-.234-2.11-.583v.06c0 2.257 1.605 4.14 3.737 4.568-.39.106-.8.162-1.227.162-.3 0-.593-.028-.877-.082.593 1.85 2.313 3.198 4.352 3.234-1.595 1.25-3.604 1.995-5.786 1.995-.376 0-.747-.022-1.112-.065 2.062 1.323 4.51 2.093 7.14 2.093 8.57 0 13.255-7.098 13.255-13.254 0-.2-.005-.402-.014-.602.91-.658 1.7-1.477 2.323-2.41z"></path>
            </g>
          </svg>
        </Link>

        <button className="sidebar-close" onClick={closeSidebar}>
          <svg viewBox="0 0 24 24" className="close-icon">
            <g>
              <path d="M13.414 12l5.793-5.793c.39-.39.39-1.023 0-1.414s-1.023-.39-1.414 0L12 10.586 6.207 4.793c-.39-.39-1.023-.39-1.414 0s-.39 1.023 0 1.414L10.586 12l-5.793 5.793c-.39.39-.39 1.023 0 1.414.195.195.45.293.707.293s.512-.098.707-.293L12 13.414l5.793 5.793c.195.195.45.293.707.293s.512-.098.707-.293c.39-.39.39-1.023 0-1.414L13.414 12z"></path>
            </g>
          </svg>
        </button>

        <nav className="sidebar-nav">
          <Link to="/home" className={`nav-item ${location.pathname === '/home' ? 'active' : ''}`} onClick={handleLinkClick}>
            <svg viewBox="0 0 24 24" className="nav-icon">
              <g>
                <path d="M22.58 7.35L12.475 1.897c-.297-.16-.654-.16-.95 0L1.425 7.35c-.297.16-.297.423 0 .583l.95.515c.297.16.654.16.95 0L12 3.73l8.675 4.718c.297.16.654.16.95 0l.95-.515c.297-.16.297-.423 0-.583zM12.95 22.225V12.797c0-.297-.254-.55-.55-.55h-1.1c-.297 0-.55.253-.55.55v9.428c0 .297.253.55.55.55h1.1c.296 0 .55-.253.55-.55zm-4.45-9.428c0-.297-.253-.55-.55-.55H6.85c-.297 0-.55.253-.55.55v9.428c0 .297.253.55.55.55h1.1c.297 0 .55-.253.55-.55v-9.428zm8.9 0c0-.297-.253-.55-.55-.55h-1.1c-.297 0-.55.253-.55.55v9.428c0 .297.253.55.55.55h1.1c.297 0 .55-.253.55-.55v-9.428z"></path>
              </g>
            </svg>
            <span>Home</span>
          </Link>

          <Link to={`/profile/${user?.id}`} className={`nav-item ${location.pathname.includes('/profile') ? 'active' : ''}`} onClick={handleLinkClick}>
            <svg viewBox="0 0 24 24" className="nav-icon">
              <g>
                <path d="M12 11.816c1.355 0 2.872-.15 3.84-1.256.814-.93 1.078-2.368.806-4.392-.38-2.825-2.117-4.512-4.646-4.512S7.734 3.343 7.354 6.17c-.272 2.022-.008 3.46.806 4.39.968 1.107 2.485 1.256 3.84 1.256zM8.84 6.368c.162-1.2.787-3.212 3.16-3.212s2.998 2.013 3.16 3.212c.207 1.55.057 2.627-.45 3.205-.455.52-1.266.743-2.71.743s-2.255-.223-2.71-.743c-.507-.578-.657-1.656-.45-3.205zm11.44 12.868c-.877-3.526-4.282-5.99-8.28-5.99s-7.403 2.464-8.28 5.99c-.172.692-.028 1.4.395 1.94.408.52 1.04.82 1.733.82h12.304c.693 0 1.325-.3 1.733-.82.424-.54.567-1.247.395-1.94zm-1.576 1.016c-.126.16-.316.246-.552.246H5.848c-.235 0-.426-.085-.552-.246-.137-.174-.18-.412-.12-.654.71-2.855 3.517-4.85 6.824-4.85s6.114 1.995 6.824 4.85c.06.242.017.48-.12.654z"></path>
              </g>
            </svg>
            <span>Profile</span>
          </Link>
        </nav>

        <button className="tweet-button">Tweet</button>

        <div className="sidebar-user" onClick={handleLogout}>
          <div className="user-avatar">
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name} />
            ) : (
              <div className="avatar-placeholder">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
            )}
          </div>
          <div className="user-info">
            <div className="user-name">{user?.name || 'User'}</div>
            <div className="user-username">@{user?.username || 'username'}</div>
          </div>
          <svg viewBox="0 0 24 24" className="more-icon">
            <g>
              <circle cx="5" cy="12" r="2"></circle>
              <circle cx="12" cy="12" r="2"></circle>
              <circle cx="19" cy="12" r="2"></circle>
            </g>
          </svg>
        </div>
      </div>
    </div>
    </>
  );
};

export default Sidebar;

