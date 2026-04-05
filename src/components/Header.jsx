import React from 'react';
import { Search, Bell, HelpCircle, ChevronDown, User } from 'lucide-react';

const Header = () => {
  return (
    <header className="header">
      <div className="search-container">
        <Search size={18} color="#6f767e" />
        <input 
          type="text" 
          placeholder="Search restaurant, users, bills..." 
          className="search-input"
        />
      </div>

      <div className="header-right">
        <button className="icon-btn">
          <Bell size={20} />
          <span className="badge"></span>
        </button>
        <button className="icon-btn">
          <HelpCircle size={20} />
        </button>
        
        <div className="user-profile">
          <img 
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop" 
            alt="Jane Doe" 
          />
          <div className="user-info">
            <span className="user-name">Welcome, Jane!</span>
          </div>
          <ChevronDown size={16} color="#6f767e" />
        </div>
      </div>
    </header>
  );
};

export default Header;
