import React, { useState, useEffect } from "react";
import garamImg from "./assets/garam.png";

function SalesCatalog() {
  const [cart, setCart] = useState([]);
  const [showCartNotification, setShowCartNotification] = useState(false);
  const [addedProduct, setAddedProduct] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  // Filter states
  const [priceFilter, setPriceFilter] = useState("");
  const [sortFilter, setSortFilter] = useState("name");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  // Animation effect on component mount
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Initialize filtered products
  useEffect(() => {
    setFilteredProducts(products);
  }, []);

  // Filter and sort products function
  const filterAndSortProducts = (priceRange, sortBy, category) => {
    let filtered = [...products];

    // Filter by price range
    if (priceRange) {
      if (priceRange === "200+") {
        filtered = filtered.filter((product) => product.price >= 200);
      } else {
        const [min, max] = priceRange.split("-").map(Number);
        filtered = filtered.filter((product) => {
          const price = product.price;
          return price >= min && price <= max;
        });
      }
    }

    // Filter by category
    if (category) {
      filtered = filtered.filter((product) => product.category === category);
    }

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

    return filtered;
  };

  // Update filtered products when filters change
  useEffect(() => {
    const filtered = filterAndSortProducts(
      priceFilter,
      sortFilter,
      categoryFilter
    );
    setFilteredProducts(filtered);
  }, [priceFilter, sortFilter, categoryFilter]);

  // Event handlers for filters
  const handlePriceFilterChange = (e) => {
    setPriceFilter(e.target.value);
  };

  const handleSortFilterChange = (e) => {
    setSortFilter(e.target.value);
  };

  const handleCategoryFilterChange = (e) => {
    setCategoryFilter(e.target.value);
  };

  // Reset all filters
  const resetFilters = () => {
    setPriceFilter("");
    setSortFilter("name");
    setCategoryFilter("");
  };

  // Cart notification effect
  useEffect(() => {
    if (showCartNotification) {
      const timer = setTimeout(() => {
        setShowCartNotification(false);
        setAddedProduct(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showCartNotification]);

  const products = [
    {
      id: 1,
      name: "Garam Ruqyah 400gr",
      price: 199.99,
      description:
        "Garam ruqyah berkualitas tinggi yang telah dibacakan doa-doa ruqyah sesuai syariat Islam untuk perlindungan spiritual dan keseimbangan diri.",
      image: garamImg,
      rating: 4.8,
      reviews: 1247,
      discountPercent: 20,
      shippingFree: true,
      location: "Kota Administrasi Jakarta Selatan",
      category: "Garam Ruqyah",
    },
    {
      id: 2,
      name: "Garam Ruqyah 600gr",
      price: 299.99,
      description:
        "Garam ruqyah premium dengan kemasan lebih besar, cocok untuk kebutuhan keluarga. Diproses dengan doa-doa ruqyah yang khusyuk.",
      image: garamImg,
      rating: 4.6,
      reviews: 892,
      discountPercent: 15,
      shippingFree: true,
      location: "Kota Administrasi Jakarta Selatan",
      category: "Garam Ruqyah",
    },
    {
      id: 3,
      name: "Garam Ruqyah 100gr",
      price: 49.99,
      description:
        "Garam ruqyah kemasan kecil yang praktis untuk dibawa kemana saja. Tetap berkualitas tinggi dengan doa-doa ruqyah yang lengkap.",
      image: garamImg,
      category: "Garam Ruqyah",
      rating: 4.4,
      reviews: 634,
      discountPercent: 10,
      shippingFree: true,
      location: "Kota Administrasi Jakarta Selatan",
    },
    {
      id: 4,
      name: "Garam Ruqyah 1kg",
      price: 399.99,
      description:
        "Garam ruqyah kemasan besar untuk kebutuhan jangka panjang. Dijamin kualitas terbaik dengan proses ruqyah yang sesuai syariat.",
      image: garamImg,
      category: "Garam Ruqyah",
      rating: 4.9,
      reviews: 2156,
      discountPercent: 25,
      shippingFree: true,
      location: "Kota Administrasi Jakarta Selatan",
    },
    {
      id: 5,
      name: "Garam Ruqyah 200gr",
      price: 99.99,
      description:
        "Garam ruqyah kemasan sedang yang cocok untuk kebutuhan pribadi. Praktis dan mudah digunakan kapan saja.",
      image: garamImg,
      category: "Garam Ruqyah",
      rating: 4.5,
      reviews: 743,
      discountPercent: 5,
      shippingFree: true,
      location: "Kota Administrasi Jakarta Selatan",
    },
    {
      id: 6,
      name: "Garam Ruqyah 50gr",
      price: 29.99,
      description:
        "Garam ruqyah kemasan mini yang sangat praktis untuk dibawa bepergian. Tetap berkualitas tinggi dengan harga terjangkau.",
      image: garamImg,
      category: "Garam Ruqyah",
      rating: 4.3,
      reviews: 456,
      discountPercent: 0,
      shippingFree: true,
      location: "Kota Administrasi Jakarta Selatan",
    },
  ];

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });

    // Show notification
    setAddedProduct(product);
    setShowCartNotification(true);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const getDiscountedPrice = (product) => {
    if (!product?.discountPercent) return product.price;
    const discounted = product.price * (1 - product.discountPercent / 100);
    return Number(discounted.toFixed(2));
  };

  const formatCurrencyIDR = (value) => {
    try {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
      }).format(value);
    } catch {
      // Fallback if Intl not available
      return `Rp${Math.round(value).toLocaleString("id-ID")}`;
    }
  };

  const ProductCard = ({ product, index }) => {
    const [isHovered, setIsHovered] = useState(false);

    const discounted = getDiscountedPrice(product);

    return (
      <div
        className="product-card"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          border: "1px solid #e2e8f0",
          borderRadius: 16,
          overflow: "hidden",
          background: "#fff",
          boxShadow:
            "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: isHovered ? "translateY(-8px)" : "translateY(0)",
          opacity: isVisible ? 1 : 0,
          animation: isVisible
            ? `fadeInUp 0.6s ease-out ${index * 0.1}s both`
            : "none",
        }}
      >
        <div
          className="product-image"
          style={{
            position: "relative",
            background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
            width: "100%",
            aspectRatio: "4 / 3",
            overflow: "hidden",
            transition: "all 0.3s ease",
          }}
        >
          <img
            src={product.image}
            alt={product.name}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "transform 0.3s ease",
              transform: isHovered ? "scale(1.05)" : "scale(1)",
            }}
          />
          {product.discountPercent ? (
            <div
              style={{
                position: "absolute",
                top: 12,
                left: 12,
                background: "linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)",
                color: "#fff",
                fontWeight: 800,
                fontSize: 13,
                padding: "6px 12px",
                borderRadius: 20,
                boxShadow: "0 4px 12px rgba(255, 107, 107, 0.4)",
                border: "2px solid #fff",
                textShadow: "0 1px 2px rgba(0, 0, 0, 0.2)",
                animation: "pulse 2s infinite",
              }}
            >
              {`-${product.discountPercent}%`}
            </div>
          ) : null}
          {product.shippingFree ? (
            <div
              style={{
                position: "absolute",
                top: 50,
                left: 12,
                background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                color: "#fff",
                fontWeight: 700,
                fontSize: 11,
                padding: "4px 10px",
                borderRadius: 12,
                boxShadow: "0 2px 8px rgba(16, 185, 129, 0.3)",
                border: "1px solid #fff",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Gratis Ongkir
            </div>
          ) : null}
          <div
            className="product-category"
            style={{
              position: "absolute",
              bottom: 8,
              left: 8,
              background: "transparent",
              color: "#ffffff",
              fontSize: 12,
              padding: "2px 6px",
              borderRadius: 4,
              fontWeight: 700,
            }}
          >
            {product.category}
          </div>
        </div>

        <div className="product-info" style={{ padding: 20 }}>
          <h3
            className="product-name"
            style={{
              margin: "0 0 8px 0",
              fontSize: 16,
              fontWeight: 700,
              lineHeight: 1.4,
              color: "#1f2937",
              fontFamily:
                "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
            }}
          >
            {product.name}
          </h3>
          <div
            className="product-price"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 8,
              flexWrap: "wrap",
            }}
          >
            <span
              className="price-discounted"
              style={{
                color: "#059669",
                fontSize: 20,
                fontWeight: 800,
                fontFamily:
                  "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
              }}
            >
              {formatCurrencyIDR(discounted)}
            </span>
            {product.discountPercent ? (
              <>
                <span
                  className="price-original"
                  style={{
                    color: "#9ca3af",
                    textDecoration: "line-through",
                    fontSize: 14,
                    fontWeight: 500,
                  }}
                >
                  {formatCurrencyIDR(product.price)}
                </span>
              </>
            ) : null}
          </div>
          <div
            className="product-meta"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              color: "#6b7280",
              fontSize: 13,
              marginBottom: 8,
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ color: "#f59e0b", fontWeight: 700, fontSize: 14 }}>
                ★
              </span>
              <span style={{ fontWeight: 600 }}>
                {product.rating.toFixed(1)}
              </span>
            </div>
            <span style={{ color: "#d1d5db" }}>•</span>
            <span style={{ fontWeight: 500 }}>
              {product.reviews.toLocaleString("id-ID")}+ terjual
            </span>
          </div>
          <div
            className="product-location"
            style={{
              color: "#9ca3af",
              fontSize: 12,
              fontWeight: 500,
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            <span>📍</span>
            <span>{product.location}</span>
          </div>
        </div>

        <div
          className="product-actions"
          style={{ display: "flex", gap: 12, padding: "0 20px 20px" }}
        >
          <button
            className="btn btn-primary buy-now-btn"
            onClick={() => addToCart(product)}
            style={{
              flex: 1,
              background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
              color: "#fff",
              border: "none",
              padding: "12px 16px",
              borderRadius: 12,
              fontWeight: 700,
              fontSize: 14,
              cursor: "pointer",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)",
              transform: "translateY(0)",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 8px 20px rgba(16, 185, 129, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 4px 12px rgba(16, 185, 129, 0.3)";
            }}
          >
            🛒 Tambah ke Keranjang
          </button>
          <button
            className="btn btn-outline quick-view-btn"
            style={{
              background: "transparent",
              color: "#6b7280",
              border: "2px solid #e5e7eb",
              padding: "12px 16px",
              borderRadius: 12,
              fontWeight: 600,
              fontSize: 14,
              cursor: "pointer",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              minWidth: "120px",
            }}
            onMouseEnter={(e) => {
              e.target.style.borderColor = "#10b981";
              e.target.style.color = "#10b981";
              e.target.style.background = "rgba(16, 185, 129, 0.05)";
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = "#e5e7eb";
              e.target.style.color = "#6b7280";
              e.target.style.background = "transparent";
            }}
          >
            👁️ Lihat Cepat
          </button>
        </div>
      </div>
    );
  };

  return (
    <main className="main catalog-main" role="main">
      <div className="container">
        {/* Cart Notification */}
        {showCartNotification && addedProduct && (
          <div
            style={{
              position: "fixed",
              top: "20px",
              right: "20px",
              background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
              color: "#fff",
              padding: "16px 24px",
              borderRadius: 16,
              boxShadow: "0 10px 25px rgba(16, 185, 129, 0.3)",
              zIndex: 1000,
              animation: "slideInRight 0.5s ease-out",
              display: "flex",
              alignItems: "center",
              gap: 12,
              maxWidth: "300px",
            }}
          >
            <div style={{ fontSize: "24px" }}>🛒</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "14px" }}>
                Ditambahkan ke Keranjang!
              </div>
              <div style={{ fontSize: "12px", opacity: 0.9 }}>
                {addedProduct.name}
              </div>
            </div>
          </div>
        )}

        {/* Header Section */}
        <section
          className="catalog-header"
          style={{
            background:
              "linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.05) 100%)",
            borderRadius: 24,
            padding: "48px 32px",
            marginBottom: "48px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-50%",
              right: "-20%",
              width: "200px",
              height: "200px",
              background:
                "radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, transparent 70%)",
              borderRadius: "50%",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-30%",
              left: "-10%",
              width: "150px",
              height: "150px",
              background:
                "radial-gradient(circle, rgba(5, 150, 105, 0.1) 0%, transparent 70%)",
              borderRadius: "50%",
            }}
          />

          <h1
            className="catalog-title"
            style={{
              fontSize: "3rem",
              fontWeight: 800,
              background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              marginBottom: "16px",
              fontFamily:
                "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
            }}
          >
            Katalog Garam Ruqyah
          </h1>
          <p
            className="catalog-subtitle"
            style={{
              fontSize: "1.25rem",
              color: "#6b7280",
              marginBottom: "32px",
              maxWidth: "600px",
              margin: "0 auto 32px",
              lineHeight: 1.6,
              fontWeight: 500,
            }}
          >
            Temukan koleksi garam ruqyah berkualitas tinggi yang telah diproses
            sesuai syariat Islam
          </p>
          <div
            className="catalog-stats"
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "48px",
              flexWrap: "wrap",
            }}
          >
            <div
              className="stat-item"
              style={{
                textAlign: "center",
                padding: "20px",
                background: "rgba(255, 255, 255, 0.8)",
                borderRadius: 16,
                minWidth: "120px",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
              }}
            >
              <span
                className="stat-number"
                style={{
                  display: "block",
                  fontSize: "2.5rem",
                  fontWeight: 800,
                  color: "#10b981",
                  marginBottom: "4px",
                }}
              >
                {filteredProducts.length}
              </span>
              <span
                className="stat-label"
                style={{
                  fontSize: "0.9rem",
                  color: "#6b7280",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  fontWeight: 600,
                }}
              >
                Produk
              </span>
            </div>
            <div
              className="stat-item"
              style={{
                textAlign: "center",
                padding: "20px",
                background: "rgba(255, 255, 255, 0.8)",
                borderRadius: 16,
                minWidth: "120px",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
              }}
            >
              <span
                className="stat-number"
                style={{
                  display: "block",
                  fontSize: "2.5rem",
                  fontWeight: 800,
                  color: "#f59e0b",
                  marginBottom: "4px",
                }}
              >
                {getTotalItems()}
              </span>
              <span
                className="stat-label"
                style={{
                  fontSize: "0.9rem",
                  color: "#6b7280",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  fontWeight: 600,
                }}
              >
                Di Keranjang
              </span>
            </div>
            <div
              className="stat-item"
              style={{
                textAlign: "center",
                padding: "20px",
                background: "rgba(255, 255, 255, 0.8)",
                borderRadius: 16,
                minWidth: "120px",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
              }}
            >
              <span
                className="stat-number"
                style={{
                  display: "block",
                  fontSize: "2.5rem",
                  fontWeight: 800,
                  color: "#8b5cf6",
                  marginBottom: "4px",
                }}
              >
                {cart.length}
              </span>
              <span
                className="stat-label"
                style={{
                  fontSize: "0.9rem",
                  color: "#6b7280",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  fontWeight: 600,
                }}
              >
                Item
              </span>
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section
          className="filter-section"
          style={{
            background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
            border: "1px solid #e2e8f0",
            borderRadius: 20,
            padding: "32px",
            marginBottom: "48px",
            boxShadow:
              "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
          }}
        >
          <div
            className="filter-controls"
            style={{
              display: "flex",
              gap: "32px",
              flexWrap: "wrap",
              alignItems: "end",
            }}
          >
            <div
              className="filter-group"
              style={{
                display: "flex",
                flexDirection: "column",
                minWidth: "200px",
                flex: 1,
              }}
            >
              <label
                htmlFor="price-filter"
                className="filter-label"
                style={{
                  fontWeight: 700,
                  marginBottom: "8px",
                  color: "#374151",
                  fontSize: "14px",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                🔍 Rentang Harga:
              </label>
              <select
                id="price-filter"
                className="filter-select"
                value={priceFilter}
                onChange={handlePriceFilterChange}
                style={{
                  padding: "12px 16px",
                  border: "2px solid #e5e7eb",
                  borderRadius: 12,
                  background: "#ffffff",
                  color: "#374151",
                  fontSize: "14px",
                  fontWeight: 500,
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#10b981";
                  e.target.style.boxShadow =
                    "0 0 0 3px rgba(16, 185, 129, 0.1)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#e5e7eb";
                  e.target.style.boxShadow = "none";
                }}
              >
                <option value="">Semua Harga</option>
                <option value="0-50">Rp 0 - 50</option>
                <option value="50-100">Rp 50 - 100</option>
                <option value="100-200">Rp 100 - 200</option>
                <option value="200+">Rp 200+</option>
              </select>
            </div>
            <div
              className="filter-group"
              style={{
                display: "flex",
                flexDirection: "column",
                minWidth: "200px",
                flex: 1,
              }}
            >
              <label
                htmlFor="sort-filter"
                className="filter-label"
                style={{
                  fontWeight: 700,
                  marginBottom: "8px",
                  color: "#374151",
                  fontSize: "14px",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                📊 Urutkan:
              </label>
              <select
                id="sort-filter"
                className="filter-select"
                value={sortFilter}
                onChange={handleSortFilterChange}
                style={{
                  padding: "12px 16px",
                  border: "2px solid #e5e7eb",
                  borderRadius: 12,
                  background: "#ffffff",
                  color: "#374151",
                  fontSize: "14px",
                  fontWeight: 500,
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#10b981";
                  e.target.style.boxShadow =
                    "0 0 0 3px rgba(16, 185, 129, 0.1)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#e5e7eb";
                  e.target.style.boxShadow = "none";
                }}
              >
                <option value="name">Nama Produk</option>
                <option value="price-low">Harga: Rendah ke Tinggi</option>
                <option value="price-high">Harga: Tinggi ke Rendah</option>
                <option value="rating">Rating Tertinggi</option>
              </select>
            </div>
            <div
              className="filter-group"
              style={{
                display: "flex",
                flexDirection: "column",
                minWidth: "200px",
                flex: 1,
              }}
            >
              <label
                htmlFor="category-filter"
                className="filter-label"
                style={{
                  fontWeight: 700,
                  marginBottom: "8px",
                  color: "#374151",
                  fontSize: "14px",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                🏷️ Kategori:
              </label>
              <select
                id="category-filter"
                className="filter-select"
                value={categoryFilter}
                onChange={handleCategoryFilterChange}
                style={{
                  padding: "12px 16px",
                  border: "2px solid #e5e7eb",
                  borderRadius: 12,
                  background: "#ffffff",
                  color: "#374151",
                  fontSize: "14px",
                  fontWeight: 500,
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#10b981";
                  e.target.style.boxShadow =
                    "0 0 0 3px rgba(16, 185, 129, 0.1)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#e5e7eb";
                  e.target.style.boxShadow = "none";
                }}
              >
                <option value="">Semua Kategori</option>
                <option value="Garam Ruqyah">Garam Ruqyah</option>
                <option value="Premium">Premium</option>
                <option value="Regular">Regular</option>
              </select>
            </div>

            {/* Reset Filter Button */}
            <div
              className="filter-group"
              style={{
                display: "flex",
                flexDirection: "column",
                minWidth: "150px",
                flex: 0,
              }}
            >
              <label
                className="filter-label"
                style={{
                  fontWeight: 700,
                  marginBottom: "8px",
                  color: "#374151",
                  fontSize: "14px",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                🔄 Reset
              </label>
              <button
                onClick={resetFilters}
                style={{
                  padding: "12px 16px",
                  border: "2px solid #ef4444",
                  borderRadius: 12,
                  background: "transparent",
                  color: "#ef4444",
                  fontSize: "14px",
                  fontWeight: 600,
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "#ef4444";
                  e.target.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "transparent";
                  e.target.style.color = "#ef4444";
                }}
              >
                Reset Semua Filter
              </button>
            </div>
          </div>

          {/* Active Filters Indicator */}
          {(priceFilter || sortFilter !== "name" || categoryFilter) && (
            <div
              style={{
                marginTop: "24px",
                padding: "16px",
                background:
                  "linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%)",
                borderRadius: 12,
                border: "1px solid rgba(16, 185, 129, 0.2)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    fontWeight: 600,
                    color: "#374151",
                    fontSize: "14px",
                  }}
                >
                  Filter Aktif:
                </span>
                {priceFilter && (
                  <span
                    style={{
                      background: "#10b981",
                      color: "#fff",
                      padding: "4px 12px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      fontWeight: 600,
                    }}
                  >
                    Harga: {priceFilter === "200+" ? "200+" : priceFilter}
                  </span>
                )}
                {sortFilter !== "name" && (
                  <span
                    style={{
                      background: "#3b82f6",
                      color: "#fff",
                      padding: "4px 12px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      fontWeight: 600,
                    }}
                  >
                    Urutkan:{" "}
                    {sortFilter === "price-low"
                      ? "Harga Rendah"
                      : sortFilter === "price-high"
                      ? "Harga Tinggi"
                      : sortFilter === "rating"
                      ? "Rating"
                      : sortFilter}
                  </span>
                )}
                {categoryFilter && (
                  <span
                    style={{
                      background: "#8b5cf6",
                      color: "#fff",
                      padding: "4px 12px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      fontWeight: 600,
                    }}
                  >
                    Kategori: {categoryFilter}
                  </span>
                )}
                <span
                  style={{
                    color: "#6b7280",
                    fontSize: "12px",
                    fontWeight: 500,
                  }}
                >
                  ({filteredProducts.length} produk ditemukan)
                </span>
              </div>
            </div>
          )}
        </section>

        {/* Products Grid */}
        <section
          className="products-section"
          style={{
            marginBottom: "48px",
          }}
        >
          <div
            className="products-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: "32px",
              padding: "0",
            }}
          >
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </section>

        {/* Cart Summary */}
        {cart.length > 0 && (
          <section
            className="cart-summary"
            style={{
              background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
              border: "1px solid #e2e8f0",
              borderRadius: 24,
              padding: "40px",
              boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
              marginTop: "48px",
            }}
          >
            <h3
              className="cart-title"
              style={{
                fontSize: "2rem",
                marginBottom: "24px",
                color: "#1f2937",
                textAlign: "center",
                fontWeight: 800,
                fontFamily:
                  "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              🛒 Keranjang Belanja ({getTotalItems()} item)
            </h3>
            <div
              className="cart-items"
              style={{
                marginBottom: "24px",
                maxHeight: "300px",
                overflowY: "auto",
              }}
            >
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="cart-item"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "16px 0",
                    borderBottom: "1px solid #e5e7eb",
                    transition: "all 0.3s ease",
                  }}
                >
                  <span
                    className="cart-item-name"
                    style={{
                      fontWeight: 600,
                      color: "#1f2937",
                      fontSize: "16px",
                      flex: 1,
                    }}
                  >
                    {item.name}
                  </span>
                  <span
                    className="cart-item-quantity"
                    style={{
                      color: "#6b7280",
                      fontSize: "14px",
                      fontWeight: 500,
                      margin: "0 16px",
                      background: "rgba(16, 185, 129, 0.1)",
                      padding: "4px 12px",
                      borderRadius: "20px",
                    }}
                  >
                    Qty: {item.quantity}
                  </span>
                  <span
                    className="cart-item-price"
                    style={{
                      fontWeight: 700,
                      color: "#10b981",
                      fontSize: "16px",
                    }}
                  >
                    {formatCurrencyIDR(
                      getDiscountedPrice(item) * item.quantity
                    )}
                  </span>
                </div>
              ))}
            </div>
            <div
              className="cart-total"
              style={{
                textAlign: "center",
                fontSize: "1.5rem",
                marginBottom: "32px",
                padding: "24px",
                background:
                  "linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.05) 100%)",
                borderRadius: 16,
                color: "#10b981",
                fontWeight: 800,
                border: "2px solid rgba(16, 185, 129, 0.2)",
              }}
            >
              <strong>
                Total:{" "}
                {formatCurrencyIDR(
                  cart.reduce(
                    (total, item) =>
                      total + getDiscountedPrice(item) * item.quantity,
                    0
                  )
                )}
              </strong>
            </div>
            <div
              className="cart-actions"
              style={{
                display: "flex",
                gap: "16px",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <button
                className="btn btn-primary"
                style={{
                  background:
                    "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                  color: "#fff",
                  border: "none",
                  padding: "16px 32px",
                  borderRadius: 12,
                  fontWeight: 700,
                  fontSize: "16px",
                  cursor: "pointer",
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)",
                  minWidth: "200px",
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow =
                    "0 8px 20px rgba(16, 185, 129, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow =
                    "0 4px 12px rgba(16, 185, 129, 0.3)";
                }}
              >
                💳 Lanjut ke Checkout
              </button>
              <button
                className="btn btn-outline"
                onClick={() => setCart([])}
                style={{
                  background: "transparent",
                  color: "#ef4444",
                  border: "2px solid #ef4444",
                  padding: "16px 32px",
                  borderRadius: 12,
                  fontWeight: 700,
                  fontSize: "16px",
                  cursor: "pointer",
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  minWidth: "200px",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "#ef4444";
                  e.target.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "transparent";
                  e.target.style.color = "#ef4444";
                }}
              >
                🗑️ Kosongkan Keranjang
              </button>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default SalesCatalog;
