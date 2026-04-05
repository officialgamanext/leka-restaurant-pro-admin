import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Utensils, ClipboardList, Layers, Table, Settings, HelpCircle, LogOut } from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (err) {
      console.error('Failed to log out', err);
    }
  };

  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
    { name: 'Restaurants', icon: <Utensils size={20} />, path: '/restaurants' },
    { name: 'Users', icon: <Users size={20} />, path: '/users' },
    { name: 'Bills', icon: <ClipboardList size={20} />, path: '/bills' },
    { name: 'Items', icon: <Layers size={20} />, path: '/items' },
    { name: 'Categories', icon: <Layers size={20} />, path: '/categories' },
    { name: 'Tables', icon: <Table size={20} />, path: '/tables' },
  ];

  return (
    <div className="sidebar">
      <div className="logo">
        <div style={{ backgroundColor: 'var(--primary)', padding: '8px', borderRadius: '8px', color: 'white', display: 'flex' }}>
          <LayoutDashboard size={24} />
        </div>
        <span>LEKA</span>
      </div>

      <div className="menu-section">
        <p className="menu-label">Main Menu</p>
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => `menu-item ${isActive ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>

      <div className="menu-section">
        <p className="menu-label">System</p>
        <div className="menu-item">
          <Settings size={20} />
          <span>Settings</span>
        </div>
        <div className="menu-item">
          <HelpCircle size={20} />
          <span>Information</span>
        </div>
        <div className="menu-item" onClick={handleLogout} style={{ cursor: 'pointer', color: '#ff4d4f', marginTop: '12px' }}>
          <LogOut size={20} />
          <span>Log out</span>
        </div>
      </div>

      {/* <div className="promo-banner">
        <h4 className="promo-title">Pro Plans</h4>
        <p className="promo-text">50% Off. Enjoy more features with Pro Plan</p>
        <button className="promo-btn">Try Pro</button>
      </div> */}
    </div>
  );
};

export default Sidebar;
