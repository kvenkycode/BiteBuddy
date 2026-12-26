import React, { useState } from 'react';
import { Link, NavLink } from 'react-router';

const FoodHeader = ({ setSearchFilter = () => {} }) => {

const [isLogin, setIsLogin] = useState(true);  
const [fillInput, setFillInput] = useState("");

 
// const btnName = "logout";

let logStatus =  isLogin ? "login" : "logout"
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom fixed-top py-3">
      <div className="container-fluid">
        {/* Brand Logo */}
        <Link to="/" className="navbar-brand d-flex align-items-center fw-bold text-danger fs-3">
          <i className="bi bi-egg-fried me-2"></i>
          BiteBuddy
        </Link>

        {/* Mobile Toggle Button */}
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#foodAppNavbar" 
          aria-controls="foodAppNavbar" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible Content */}
        <div className="collapse navbar-collapse" id="foodAppNavbar">
          
          {/* Navigation Links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4">
            <li className="nav-item">
              <NavLink 
                to="/" 
                end
                className={({ isActive }) => `nav-link fw-semibold ${isActive ? 'text-danger' : ''}`}
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                to="/menu" 
                className={({ isActive }) => `nav-link fw-semibold ${isActive ? 'text-danger' : ''}`}
              >
                Browse Menu
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                to="/orders" 
                className={({ isActive }) => `nav-link fw-semibold ${isActive ? 'text-danger' : ''}`}
              >
                Track Orders
              </NavLink>
            </li>
          </ul>

          {/* Search Bar */}
          <form
            className="d-flex me-lg-3 my-2 my-lg-0 w-50"
            style={{ maxWidth: '250px' }}
            onSubmit={(event) => {
              event.preventDefault();
              setSearchFilter(fillInput);
            }}
          >
            <div className="input-group">
              <input 
                type="text" 
                className="form-control bg-light border-0" 
                placeholder="Search meals, cuisines..." 
                aria-label="Search food" 
              value={fillInput}
                onChange={(e)=> setFillInput(e.target.value)}
              />
              <button className="btn btn-danger" type="submit"
              >
                <i className="bi bi-search"></i>
              </button>
            </div>
          </form>

          {/* Action Buttons (Cart & Profile) */}
          <div className="d-flex align-items-center gap-3">
            <Link to="/cart" className="btn btn-outline-dark position-relative d-flex align-items-center">
              <i className="bi bi-cart3 me-2"></i>
              Cart
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                3
              </span>
            </Link>
            
            <Link to="/profile" className="btn btn-danger rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
              <i className="bi bi-person-fill text-white"></i>
            </Link>
             <button to="/login" className="btn btn-outline-dark position-relative d-flex align-items-center" onClick={() => setIsLogin((pre) => !pre)}>
            {logStatus}
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default FoodHeader;
