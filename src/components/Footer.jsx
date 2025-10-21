import React from 'react';

export default function Footer(){
  return (
    <footer>
      <div className="container foot-grid">
        <div>
          <h3>Logo here</h3>
          <p className="muted">Your AI-powered partner for local SEO success.</p>
          <div className="social">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Twitter">t</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="Instagram">◎</a>
          </div>
        </div>
        <div>
          <h4>Company</h4>
          <p><a href="#" className="muted">About Us</a></p>
          <p><a href="#" className="muted">Careers</a></p>
          <p><a href="#" className="muted">Press</a></p>
        </div>
        <div>
          <h4>Legal</h4>
          <p><a href="#" className="muted">Terms of Service</a></p>
          <p><a href="#" className="muted">Privacy Policy</a></p>
        </div>
        <div>
          <h4>Contact</h4>
          <p><a href="#" className="muted">Email Us</a></p>
          <p><a href="#" className="muted">Call Us</a></p>
        </div>
      </div>
      <div className="container" style={{marginTop:24, color:'#6b7280', fontSize:14}}>
        © 2025 SEO Bot. All rights reserved.
      </div>
    </footer>
  )
}
