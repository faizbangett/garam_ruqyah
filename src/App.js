import React, { useState } from "react";
import Header from "./header";
import Footer from "./Footer";
import SalesCatalog from "./SalesCatalog";
import Contact from "./Contact";
import MainContent from "./MainContent";
import About from "./About";
import "./App.css";
import "./styles.css";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="App">
      <Header currentPage={currentPage} navigateTo={navigateTo} />

      {currentPage === "home" && (
        <MainContent userStatus="premium" navigateTo={navigateTo} />
      )}
      {currentPage === "about" && <About />}
      {currentPage === "catalog" && <SalesCatalog />}
      {currentPage === "contact" && <Contact />}
      <Footer />
    </div>
  );
}

export default App;
