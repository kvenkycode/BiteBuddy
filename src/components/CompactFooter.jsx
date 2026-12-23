import React from 'react';

const CompactFooter = () => {

  return (
    <footer className="bg-dark text-light border-top border-secondary py-3 mt-auto fixed-bottom ">
      <div className="container">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 small">
          
          {/* Left: Brand & Copyright */}
          <div className="d-flex align-items-center gap-3">
            <span className="text-warning fw-bold fs-6">
              <i className="bi bi-egg-fried me-1"></i>The Bistro
            </span>
            <span>&copy; {new Date().getFullYear()} All rights reserved.</span>
          </div>

          {/* Center: Minimal Links */}
          <div className="d-flex gap-4">
            <a href="#menu" className="text-reset text-decoration-none text-warning-hover">Menu</a>
            <a href="#book" className="text-reset text-decoration-none text-warning-hover">Book Table</a>
            <a href="#privacy" className="text-reset text-decoration-none text-warning-hover">Privacy</a>
          </div>

          {/* Right: Quick Contact & Socials */}
          <div className="d-flex align-items-center gap-3">
            <span><i className="bi bi-telephone me-1 text-warning"></i>+91 98765 43210</span>
            <div className="d-flex gap-2 fs-6">
              <a href="#instagram" className="text-reset"><i className="bi bi-instagram"></i></a>
              <a href="#facebook" className="text-reset"><i className="bi bi-facebook"></i></a>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default CompactFooter;
