import React from "react";

function Header({ currentPage, navigateTo }) {
  const websiteName = "Garam Ruqyah";
  const currentDate = new Date().toLocaleDateString();
  const isOpen = true;

  const handleNavClick = (e, page) => {
    e.preventDefault();
    navigateTo(page);
  };

  return (
    <header className="site-header" role="banner">
      <div className="container header-inner">
        <div className="brand">
          <h1 className="site-title">{websiteName}</h1>
          <p className="site-date" aria-live="polite">
            Today is: {currentDate}
          </p>
        </div>       
        <nav className="site-nav" aria-label="Primary">
          <ul className="nav-list">
            <li className="nav-item">
              <button 
                className={`nav-link ${currentPage === "home" ? "nav-link-active" : ""}`}
                onClick={(e) => handleNavClick(e, "home")}
                aria-current={currentPage === "home" ? "page" : undefined}
              >
                Home
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${currentPage === "about" ? "nav-link-active" : ""}`}
                onClick={(e) => handleNavClick(e, "about")}
                aria-current={currentPage === "about" ? "page" : undefined}
              >
                About
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${currentPage === "catalog" ? "nav-link-active" : ""}`}
                onClick={(e) => handleNavClick(e, "catalog")}
                aria-current={currentPage === "catalog" ? "page" : undefined}
              >
                Catalog
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${currentPage === "contact" ? "nav-link-active" : ""}`}
                onClick={(e) => handleNavClick(e, "contact")}
                aria-current={currentPage === "contact" ? "page" : undefined}
              >
                Contact
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
