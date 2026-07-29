import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMenu, FiSearch, FiBell, FiMoon, FiSun, FiUser } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useDarkMode } from '../../hooks/useDarkMode';
import api from '../../services/api';
import './TopBar.css';
import NotificationDropdown from './NotificationDropdown';
import ProfileDropdown from './ProfileDropdown';

const TopBar = ({ toggleSidebar }) => {
  const { user } = useAuth();
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const navigate = useNavigate();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/board?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="topbar">
      <div className="topbar__left">
        {user && (
          <button className="topbar__menu-btn btn-icon btn-ghost hide-desktop" onClick={toggleSidebar}>
            <FiMenu size={20} />
          </button>
        )}
        
        {/* Only show search if user is logged in, or show for public? Let's show search to everyone but style it */}
        <form className="topbar__search search-bar" onSubmit={handleSearch}>
          <FiSearch className="search-bar__icon" size={16} />
          <input 
            type="text" 
            className="search-bar__input" 
            placeholder="Search food, categories..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="search-bar__kbd hide-mobile">
            <span className="kbd">Ctrl</span>
            <span className="kbd">K</span>
          </div>
        </form>
      </div>

      <div className="topbar__right">
        <button className="topbar__btn btn-icon btn-ghost" onClick={toggleDarkMode} title="Toggle Dark Mode">
          {isDarkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
        </button>

        {user ? (
          <>
            <div className="topbar__notif-wrapper">
              <button 
                className={`topbar__btn btn-icon btn-ghost ${showNotif ? 'active' : ''}`}
                onClick={() => { setShowNotif(!showNotif); setShowProfile(false); }}
              >
                <FiBell size={18} />
                {unreadCount > 0 && <span className="notif-badge">{unreadCount > 9 ? '9+' : unreadCount}</span>}
              </button>
              {showNotif && (
                <NotificationDropdown 
                  onClose={() => setShowNotif(false)} 
                  setUnreadCount={setUnreadCount} 
                />
              )}
            </div>

            <div className="topbar__profile-wrapper">
              <button 
                className="topbar__profile-btn"
                onClick={() => { setShowProfile(!showProfile); setShowNotif(false); }}
              >
                {user.profileImage ? (
                  <img src={user.profileImage} alt={user.name} className="avatar avatar--sm" />
                ) : (
                  <div className="avatar avatar--sm">{user.name.charAt(0).toUpperCase()}</div>
                )}
              </button>
              {showProfile && (
                <ProfileDropdown onClose={() => setShowProfile(false)} />
              )}
            </div>
          </>
        ) : (
          <div className="topbar__auth-actions">
            <button className="btn btn-ghost" onClick={() => navigate('/login')}>Login</button>
            <button className="btn btn-primary" onClick={() => navigate('/register')}>Get Started</button>
          </div>
        )}
      </div>
    </header>
  );
};

export default TopBar;
