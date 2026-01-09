import React from 'react';
import { Outlet } from 'react-router-dom';
import './MainLayout.css';

const MainLayout = () => {
  return (
    <div className="main-layout">
      <header className="main-header">
        <div className="header-content">
          <div className="logo">
            <h1>Product Manager</h1>
          </div>
          <nav className="main-nav">
          </nav>
        </div>
      </header>
      
      <main className="main-content">
        <div className="content-wrapper">
          <Outlet />
        </div>
      </main>
      
      <footer className="main-footer">
        <div className="footer-content">
          <p>&copy; 2026 Product Manager. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
