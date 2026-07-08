import React from 'react';
import { Outlet, Link } from 'react-router-dom';

class Layout extends React.Component {
  render() {
    return (
      <main className="container mt-4">
        <div className="row mb-4">
          <header>
            <nav className="navbar navbar-expand-lg navbar-light">
              <Link className="navbar-brand" to="/">
                <img
                  src="/book-edu.png"
                  alt="Book Education"
                  className="img-fluid"
                  style={{ width: '150px' }}
                />
              </Link>

              <div className="navbar-collapse justify-content-end" id="navbarNav">
                <ul className="navbar-nav mr-auto">
                  <li className="nav-item active">
                    <Link to="/" className="nav-link">Home</Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/about" className="nav-link">About</Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/guestbook" className="nav-link">GuestBook</Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/faq" className="nav-link">FAQ</Link>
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
}

export default Layout;
