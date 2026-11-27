import React from 'react'
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';

function Footer() {
  return (
    <div>
      <footer className="bg-dark text-white pt-5 pb-3">
        <div className="container">
          <div className="row g-4">

            {/* Company */}
            <div className="col-md-4">
              <h3 className="fw-bold">rBuilder</h3>
              <p className="text-secondary">
                Build your professional resume and take
                the next step in your career.
              </p>
            </div>

            {/* Quick Links */}
            <div className="col-6 col-md-2">
              <h5>Quick Links</h5>
              <ul className="list-unstyled">
                <li><Link to="/" className="text-secondary text-decoration-none">Home</Link></li>
                <li><Link to="/about" className="text-secondary text-decoration-none">About</Link></li>
                <li><Link to="/login" className="text-secondary text-decoration-none">Login</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div className="col-6 col-md-3">
              <h5>Services</h5>
              <ul className="list-unstyled text-secondary">
                <li>Resume Builder</li>
                <li>Resume Templates</li>
                <li>AI Resume Review</li>
              </ul>
            </div>

            {/* Social Media */}
            <div className="col-md-3">
              <h5>Follow Us</h5>
              <div className="d-flex gap-3 fs-4">
                <FaFacebook />
                <FaInstagram />
                <FaLinkedin />
                <FaGithub />
              </div>
            </div>

          </div>

          <hr className="border-secondary mt-4" />

          <div className="text-center text-secondary">
            <p className="mb-0">
              © 2026 rBuilder. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer
