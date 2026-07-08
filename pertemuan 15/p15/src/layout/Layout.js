import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';

function Layout() {
  return (
    <main className="container mt-4">
      <div className="row mb-4">
        <header>
          <nav className="navbar navbar-expand-lg navbar-light">
            <NavLink className="navbar-brand" to="/">
              <img
                src="/book-edu.png"
                alt="Book Education"
                className="img-fluid"
                style={{ width: '150px' }}
              />
            </NavLink>

            <div className="navbar-collapse justify-content-end" id="navbarNav">
              <ul className="navbar-nav mr-auto">
                <li className="nav-item active">
                  <NavLink to="/" className="nav-link" end>Home</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/about" className="nav-link">About</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/guestbook" className="nav-link">GuestBook</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/faq" className="nav-link">FAQ</NavLink>
                </li>
              </ul>
            </div>
          </nav>
        </header>
      </div>

      <Outlet />
    </main>
  );
}

export default Layout;
