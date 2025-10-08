import React from "react";

function MainContent({ userStatus, navigateTo }) {
  return (
    <main className="main" role="main">
      <div className="container">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <div className="hero-left">
              <div className="hero-visual">
                <div className="salt-pile">
                  <div className="salt-hands"></div>
                  <div className="prayer-beads"></div>
                </div>
              </div>
              <h1 className="hero-title">
                Temukan Ketenangan Jiwa <br />
                dengan Garam Ruqyah <br />
                Pilihan Umat.
              </h1>
              <p className="hero-subtitle">
                Solusi Alami untuk Perlindungan Spiritual dan Keseimbangan Diri.
              </p>
              <div className="hero-question">
                <h2>Apa itu Garam Ruqyah?</h2>
                <p>
                  Garam Ruqyah adalah garam yang telah dibacakan doa-doa <br />
                  ruqyah sesuai dengan tuntunan syariat Islam untuk <br />
                  memberikan perlindungan spiritual <br />
                  dan keseimbangan diri.
                </p>
              </div>
              <button
                className="btn-explore"
                onClick={() => navigateTo("catalog")}
              >
                Jelajahi Produk Kami
              </button>
            </div>

            <div className="hero-right">
              <div className="benefits-section">
                <h3 className="benefits-title">
                  Mengapa Memilih Garam Ruqyah Kami?
                </h3>
                <p className="benefits-description">
                  Kami memastikan setiap butir garam ruqyah diproses dengan
                  cermat dan teliti, sesuai dengan tuntunan syariat Islam.
                </p>
                <div className="benefits-icons">
                  <div className="benefit-item">
                    <div className="benefit-icon leaf-icon"></div>
                    <span>Bahan Alami & Murni</span>
                  </div>
                  <div className="benefit-item">
                    <div className="benefit-icon thumbs-icon"></div>
                    <span>Proses Pembuatan Sesuai Syariat</span>
                  </div>
                  <div className="benefit-item">
                    <div className="benefit-icon person-icon"></div>
                    <span>Telah Teruji & Terpercaya</span>
                  </div>
                </div>
              </div>

              <div className="products-section">
                <h3 className="products-title">Produk Kami</h3>
                <div className="products-grid">
                  <div className="product-card">
                    <div className="product-image">
                      <div className="product-sack"></div>
                      <div className="product-salt"></div>
                    </div>
                    <div className="product-info">
                      <h4>Garam Ruqyah Original</h4>
                      <p className="product-price">Rp. 5,000</p>
                    </div>
                  </div>
                  <div className="product-card">
                    <div className="product-image">
                      <div className="product-sack"></div>
                      <div className="product-salt"></div>
                    </div>
                    <div className="product-info">
                      <h4>Garam Mandi Ruqyah</h4>
                      <p className="product-price">Rp. 5,000</p>
                    </div>
                  </div>
                  <div className="product-card">
                    <div className="product-image">
                      <div className="product-sack"></div>
                      <div className="product-salt"></div>
                    </div>
                    <div className="product-info">
                      <h4>Garam Rendam Ruqyah</h4>
                      <p className="product-price">Rp. 5,000</p>
                    </div>
                  </div>
                </div>
                <button className="btn-view-all">Lihat Semua Produk</button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default MainContent;
