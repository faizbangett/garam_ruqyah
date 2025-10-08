import React from "react";

function Footer() {
  const currentYear = new Date().getFullYear();
  const isOpen = true;

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container footer-inner">
        <p>&copy; {currentYear} My React App. All rights reserved.</p>
        <p className="status">
          Status:{" "}
          <span className={isOpen ? "badge badge-open" : "badge badge-closed"}>
            {isOpen ? "Open" : "Closed"}
          </span>
        </p>
        {isOpen && <p className="schedule">We are open from 9 AM to 5 PM</p>}
      </div>
    </footer>
  );
}

export default Footer;
