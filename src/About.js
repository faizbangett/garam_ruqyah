import React, { useState, useEffect } from "react";

function About() {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleSections, setVisibleSections] = useState({});

  // Animation effect on component mount
  useEffect(() => {
    setIsVisible(true);

    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => ({
              ...prev,
              [entry.target.id]: true,
            }));
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe all sections
    const sections = document.querySelectorAll(".animate-on-scroll");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      title: "Keaslian Garam",
      description:
        "Dijamin asli dan sudah melalui proses spiritual sesuai syariat Islam",
      icon: "✨",
      color: "#10b981",
    },
    {
      title: "Manfaat Spiritual",
      description:
        "Untuk kesehatan jasmani dan rohani serta perlindungan spiritual",
      icon: "🕊️",
      color: "#3b82f6",
    },
    {
      title: "Pengalaman Terbaik",
      description:
        "Kemudahan pembelian online dan pengiriman aman ke seluruh Indonesia",
      icon: "🚀",
      color: "#8b5cf6",
    },
    {
      title: "Kualitas Premium",
      description:
        "Produk berkualitas tinggi dengan standar produksi yang ketat",
      icon: "⭐",
      color: "#f59e0b",
    },
    {
      title: "Pelayanan 24/7",
      description: "Customer service siap membantu Anda kapan saja",
      icon: "💬",
      color: "#ef4444",
    },
    {
      title: "Garansi Kepuasan",
      description: "100% garansi kepuasan atau uang kembali",
      icon: "🛡️",
      color: "#06b6d4",
    },
  ];

  const teamMembers = [
    {
      name: "Muhammad Alfin Faiz",
      role: "Founder & CEO",
      description:
        "Sebagai pendiri Garam Ruqyah Platform, Muhammad Alfin Faiz berkomitmen untuk menyediakan produk garam berkualitas tinggi yang dapat memberikan manfaat spiritual dan kesehatan bagi masyarakat.",
      testimonial:
        '"Dengan izin Allah, kami hadir untuk memberikan solusi spiritual terbaik bagi umat."',
      image: "👨‍💼",
      color: "#10b981",
    },
    {
      name: "Guz Idam",
      role: "Head of Production",
      description:
        "Bertanggung jawab atas pengelolaan dan pengembangan produk Garam Ruqyah, Guz Idam memastikan produk yang disediakan memenuhi standar kualitas tinggi dan memberikan manfaat yang maksimal bagi pengguna.",
      testimonial:
        '"Setiap butir garam diproses dengan hati yang ikhlas dan doa yang tulus."',
      image: "👨‍🔬",
      color: "#3b82f6",
    },
    {
      name: "Syahroni",
      role: "Product Manager",
      description:
        "Seorang pemikir strategis yang memimpin visi produk Garam Ruqyah Platform, serta memastikan pengembangan dan distribusi produk yang sesuai dengan kebutuhan pelanggan dan nilai spiritual kami.",
      testimonial:
        '"Inovasi dan kualitas adalah kunci kesuksesan kami dalam melayani umat."',
      image: "👨‍💻",
      color: "#8b5cf6",
    },
  ];

  return (
    <main className="main" role="main">
      <div className="container">
        {/* Introduction Section */}
        <section
          className="hero about-hero animate-on-scroll"
          id="hero-section"
          style={{
            background:
              "linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(59, 130, 246, 0.05) 50%, rgba(139, 92, 246, 0.1) 100%)",
            borderRadius: "32px",
            padding: "80px 40px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
            marginBottom: "60px",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          {/* Background decorative elements */}
          <div
            style={{
              position: "absolute",
              top: "-50%",
              right: "-20%",
              width: "300px",
              height: "300px",
              background:
                "radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, transparent 70%)",
              borderRadius: "50%",
              animation: "float 6s ease-in-out infinite",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-30%",
              left: "-10%",
              width: "250px",
              height: "250px",
              background:
                "radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)",
              borderRadius: "50%",
              animation: "float 8s ease-in-out infinite reverse",
            }}
          />

          <h1
            className="hero-title"
            style={{
              fontSize: "3.5rem",
              fontWeight: 800,
              background:
                "linear-gradient(135deg, #10b981 0%, #3b82f6 50%, #8b5cf6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              marginBottom: "24px",
              fontFamily:
                "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
              lineHeight: 1.2,
            }}
          >
            Garam Ruqyah Platform
          </h1>
          <p
            className="hero-subtitle"
            style={{
              fontSize: "1.4rem",
              color: "#6b7280",
              marginBottom: "32px",
              maxWidth: "800px",
              margin: "0 auto 32px",
              lineHeight: 1.6,
              fontWeight: 500,
            }}
          >
            Menyediakan Garam Ruqyah berkualitas tinggi untuk kesehatan,
            keberkahan, dan perlindungan spiritual Anda.
          </p>
          <div
            className="status-indicator"
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            <span
              className="badge badge-open"
              style={{
                background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                color: "#fff",
                padding: "12px 24px",
                borderRadius: "25px",
                fontWeight: 700,
                fontSize: "14px",
                boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)",
                border: "2px solid rgba(255, 255, 255, 0.2)",
              }}
            >
              🟢 Sedang Beroperasi
            </span>
            <span
              style={{
                background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
                color: "#fff",
                padding: "12px 24px",
                borderRadius: "25px",
                fontWeight: 700,
                fontSize: "14px",
                boxShadow: "0 4px 12px rgba(59, 130, 246, 0.3)",
                border: "2px solid rgba(255, 255, 255, 0.2)",
              }}
            >
              ⭐ 100% Halal & Terpercaya
            </span>
          </div>
        </section>

        {/* Introduction Content */}
        <section
          className="card about-intro animate-on-scroll"
          id="intro-section"
          style={{
            background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
            border: "1px solid #e2e8f0",
            borderRadius: "24px",
            padding: "48px",
            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
            marginBottom: "60px",
            opacity: visibleSections["intro-section"] ? 1 : 0,
            transform: visibleSections["intro-section"]
              ? "translateY(0)"
              : "translateY(30px)",
            transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          <h2
            className="card-title"
            style={{
              fontSize: "2.5rem",
              fontWeight: 800,
              color: "#1f2937",
              marginBottom: "24px",
              textAlign: "center",
              fontFamily:
                "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
              background: "linear-gradient(135deg, #10b981 0%, #3b82f6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Selamat Datang di Garam Ruqyah Platform
          </h2>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: "32px",
            }}
          >
            <div
              style={{
                width: "80px",
                height: "4px",
                background: "linear-gradient(135deg, #10b981 0%, #3b82f6 100%)",
                borderRadius: "2px",
              }}
            ></div>
          </div>
          <p
            className="card-text"
            style={{
              fontSize: "1.1rem",
              color: "#6b7280",
              lineHeight: 1.7,
              marginBottom: "20px",
              textAlign: "center",
              maxWidth: "800px",
              margin: "0 auto 20px",
            }}
          >
            Garam Ruqyah Platform adalah tempat terbaik untuk membeli Garam
            Ruqyah yang telah melalui proses spiritual untuk meningkatkan
            kualitas hidup Anda. Kami menyediakan garam yang tidak hanya
            bermanfaat untuk kesehatan tubuh, tetapi juga memberikan
            perlindungan spiritual dan ketenangan jiwa.
          </p>
          <p
            className="card-text"
            style={{
              fontSize: "1.1rem",
              color: "#6b7280",
              lineHeight: 1.7,
              textAlign: "center",
              maxWidth: "800px",
              margin: "0 auto",
            }}
          >
            Garam Ruqyah kami dirancang untuk membantu Anda dalam berbagai aspek
            kehidupan, mulai dari kesehatan hingga mencari keberkahan dalam
            kehidupan sehari-hari. Temukan berbagai pilihan produk Garam Ruqyah
            kami dan rasakan manfaatnya dalam kehidupan Anda.
          </p>
          <div style={{ textAlign: "center", marginTop: "32px" }}>
            <button
              style={{
                background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                color: "#fff",
                border: "none",
                padding: "16px 32px",
                borderRadius: "12px",
                fontWeight: 700,
                fontSize: "16px",
                cursor: "pointer",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)",
                marginRight: "16px",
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
              🛒 Beli Sekarang
            </button>
            <button
              style={{
                background: "transparent",
                color: "#3b82f6",
                border: "2px solid #3b82f6",
                padding: "16px 32px",
                borderRadius: "12px",
                fontWeight: 700,
                fontSize: "16px",
                cursor: "pointer",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "#3b82f6";
                e.target.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "transparent";
                e.target.style.color = "#3b82f6";
              }}
            >
              📞 Hubungi Kami
            </button>
          </div>
        </section>

        {/* Features Section */}
        <section
          className="features-section animate-on-scroll"
          id="features-section"
          style={{
            marginBottom: "80px",
            opacity: visibleSections["features-section"] ? 1 : 0,
            transform: visibleSections["features-section"]
              ? "translateY(0)"
              : "translateY(30px)",
            transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          <h2
            className="section-title"
            style={{
              fontSize: "3rem",
              fontWeight: 800,
              textAlign: "center",
              marginBottom: "16px",
              color: "#1f2937",
              fontFamily:
                "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
              background:
                "linear-gradient(135deg, #10b981 0%, #3b82f6 50%, #8b5cf6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Fitur Utama
          </h2>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: "48px",
            }}
          >
            <div
              style={{
                width: "100px",
                height: "4px",
                background: "linear-gradient(135deg, #10b981 0%, #3b82f6 100%)",
                borderRadius: "2px",
              }}
            ></div>
          </div>
          <div
            className="features-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "32px",
              padding: "0",
            }}
          >
            {features.map((feature, index) => (
              <div
                key={index}
                className="feature-card"
                style={{
                  background:
                    "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                  border: "1px solid #e2e8f0",
                  borderRadius: "20px",
                  padding: "40px 32px",
                  textAlign: "center",
                  boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  position: "relative",
                  overflow: "hidden",
                  opacity: visibleSections["features-section"] ? 1 : 0,
                  transform: visibleSections["features-section"]
                    ? "translateY(0)"
                    : "translateY(30px)",
                  animation: visibleSections["features-section"]
                    ? `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                    : "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow =
                    "0 20px 40px rgba(0, 0, 0, 0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 25px rgba(0, 0, 0, 0.1)";
                }}
              >
                <div
                  className="feature-icon"
                  style={{
                    fontSize: "4rem",
                    marginBottom: "24px",
                    display: "block",
                    background: `linear-gradient(135deg, ${feature.color}20 0%, ${feature.color}10 100%)`,
                    width: "100px",
                    height: "100px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 24px",
                    border: `3px solid ${feature.color}30`,
                    transition: "all 0.3s ease",
                  }}
                >
                  {feature.icon}
                </div>
                <h3
                  className="feature-title"
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    marginBottom: "16px",
                    color: "#1f2937",
                    fontFamily:
                      "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                  }}
                >
                  {feature.title}
                </h3>
                <p
                  className="feature-description"
                  style={{
                    color: "#6b7280",
                    lineHeight: 1.6,
                    fontSize: "1rem",
                    fontWeight: 500,
                  }}
                >
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section
          className="team-section animate-on-scroll"
          id="team-section"
          style={{
            marginBottom: "80px",
            opacity: visibleSections["team-section"] ? 1 : 0,
            transform: visibleSections["team-section"]
              ? "translateY(0)"
              : "translateY(30px)",
            transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          <h2
            className="section-title"
            style={{
              fontSize: "3rem",
              fontWeight: 800,
              textAlign: "center",
              marginBottom: "16px",
              color: "#1f2937",
              fontFamily:
                "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
              background:
                "linear-gradient(135deg, #10b981 0%, #3b82f6 50%, #8b5cf6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Tim Garam Ruqyah
          </h2>
          <p
            className="section-subtitle"
            style={{
              textAlign: "center",
              color: "#6b7280",
              fontSize: "1.2rem",
              marginBottom: "48px",
              maxWidth: "600px",
              margin: "0 auto 48px",
              lineHeight: 1.6,
              fontWeight: 500,
            }}
          >
            Tim profesional yang berdedikasi dalam menyediakan Garam Ruqyah
            berkualitas tinggi dengan perhatian pada setiap proses produksi.
          </p>
          <div
            className="team-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
              gap: "32px",
              padding: "0",
            }}
          >
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="team-card"
                style={{
                  background:
                    "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                  border: "1px solid #e2e8f0",
                  borderRadius: "24px",
                  padding: "40px 32px",
                  textAlign: "center",
                  boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  position: "relative",
                  overflow: "hidden",
                  opacity: visibleSections["team-section"] ? 1 : 0,
                  transform: visibleSections["team-section"]
                    ? "translateY(0)"
                    : "translateY(30px)",
                  animation: visibleSections["team-section"]
                    ? `fadeInUp 0.6s ease-out ${index * 0.2}s both`
                    : "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow =
                    "0 20px 40px rgba(0, 0, 0, 0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 25px rgba(0, 0, 0, 0.1)";
                }}
              >
                <div
                  style={{
                    fontSize: "6rem",
                    marginBottom: "24px",
                    display: "block",
                    background: `linear-gradient(135deg, ${member.color}20 0%, ${member.color}10 100%)`,
                    width: "120px",
                    height: "120px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 24px",
                    border: `4px solid ${member.color}30`,
                    transition: "all 0.3s ease",
                  }}
                >
                  {member.image}
                </div>
                <h3
                  className="team-name"
                  style={{
                    fontSize: "1.8rem",
                    fontWeight: 700,
                    marginBottom: "8px",
                    color: "#1f2937",
                    fontFamily:
                      "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                  }}
                >
                  {member.name}
                </h3>
                <p
                  className="team-role"
                  style={{
                    color: member.color,
                    fontWeight: 600,
                    marginBottom: "20px",
                    fontSize: "1.1rem",
                    background: `linear-gradient(135deg, ${member.color}20 0%, ${member.color}10 100%)`,
                    padding: "8px 16px",
                    borderRadius: "20px",
                    display: "inline-block",
                  }}
                >
                  {member.role}
                </p>
                <p
                  className="team-description"
                  style={{
                    color: "#6b7280",
                    lineHeight: 1.6,
                    fontSize: "1rem",
                    fontWeight: 500,
                    marginBottom: "24px",
                  }}
                >
                  {member.description}
                </p>
                <div
                  style={{
                    background: `linear-gradient(135deg, ${member.color}10 0%, ${member.color}05 100%)`,
                    border: `2px solid ${member.color}20`,
                    borderRadius: "16px",
                    padding: "20px",
                    fontStyle: "italic",
                    color: "#4b5563",
                    fontSize: "0.95rem",
                    lineHeight: 1.5,
                    fontWeight: 500,
                  }}
                >
                  {member.testimonial}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Company Values */}
        <section
          className="values-section animate-on-scroll"
          id="values-section"
          style={{
            marginBottom: "80px",
            opacity: visibleSections["values-section"] ? 1 : 0,
            transform: visibleSections["values-section"]
              ? "translateY(0)"
              : "translateY(30px)",
            transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          <h2
            className="section-title"
            style={{
              fontSize: "3rem",
              fontWeight: 800,
              textAlign: "center",
              marginBottom: "48px",
              color: "#1f2937",
              fontFamily:
                "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
              background:
                "linear-gradient(135deg, #10b981 0%, #3b82f6 50%, #8b5cf6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Misi, Visi & Nilai Kami
          </h2>
          <div
            className="values-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
              gap: "32px",
              padding: "0",
            }}
          >
            <div
              className="value-card"
              style={{
                background:
                  "linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(16, 185, 129, 0.02) 100%)",
                border: "2px solid rgba(16, 185, 129, 0.2)",
                borderRadius: "24px",
                padding: "40px 32px",
                textAlign: "center",
                boxShadow: "0 10px 25px rgba(16, 185, 129, 0.1)",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                position: "relative",
                overflow: "hidden",
                opacity: visibleSections["values-section"] ? 1 : 0,
                transform: visibleSections["values-section"]
                  ? "translateY(0)"
                  : "translateY(30px)",
                animation: visibleSections["values-section"]
                  ? `fadeInUp 0.6s ease-out 0.1s both`
                  : "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow =
                  "0 20px 40px rgba(16, 185, 129, 0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 10px 25px rgba(16, 185, 129, 0.1)";
              }}
            >
              <div style={{ fontSize: "4rem", marginBottom: "24px" }}>🎯</div>
              <h3
                className="value-title"
                style={{
                  fontSize: "1.8rem",
                  fontWeight: 700,
                  marginBottom: "20px",
                  color: "#10b981",
                  fontFamily:
                    "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                }}
              >
                Misi Kami
              </h3>
              <p
                className="value-text"
                style={{
                  color: "#6b7280",
                  lineHeight: 1.6,
                  fontSize: "1rem",
                  fontWeight: 500,
                }}
              >
                Menyediakan Garam Ruqyah yang tidak hanya mendukung kesehatan
                fisik, tetapi juga memberikan ketenangan dan perlindungan
                spiritual.
              </p>
            </div>
            <div
              className="value-card"
              style={{
                background:
                  "linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(59, 130, 246, 0.02) 100%)",
                border: "2px solid rgba(59, 130, 246, 0.2)",
                borderRadius: "24px",
                padding: "40px 32px",
                textAlign: "center",
                boxShadow: "0 10px 25px rgba(59, 130, 246, 0.1)",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                position: "relative",
                overflow: "hidden",
                opacity: visibleSections["values-section"] ? 1 : 0,
                transform: visibleSections["values-section"]
                  ? "translateY(0)"
                  : "translateY(30px)",
                animation: visibleSections["values-section"]
                  ? `fadeInUp 0.6s ease-out 0.2s both`
                  : "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow =
                  "0 20px 40px rgba(59, 130, 246, 0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 10px 25px rgba(59, 130, 246, 0.1)";
              }}
            >
              <div style={{ fontSize: "4rem", marginBottom: "24px" }}>👁️</div>
              <h3
                className="value-title"
                style={{
                  fontSize: "1.8rem",
                  fontWeight: 700,
                  marginBottom: "20px",
                  color: "#3b82f6",
                  fontFamily:
                    "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                }}
              >
                Visi Kami
              </h3>
              <p
                className="value-text"
                style={{
                  color: "#6b7280",
                  lineHeight: 1.6,
                  fontSize: "1rem",
                  fontWeight: 500,
                }}
              >
                Menjadi platform terpercaya dalam penyediaan Garam Ruqyah yang
                dapat membantu meningkatkan kualitas hidup melalui perlindungan
                spiritual dan kesehatan.
              </p>
            </div>
            <div
              className="value-card"
              style={{
                background:
                  "linear-gradient(135deg, rgba(139, 92, 246, 0.05) 0%, rgba(139, 92, 246, 0.02) 100%)",
                border: "2px solid rgba(139, 92, 246, 0.2)",
                borderRadius: "24px",
                padding: "40px 32px",
                textAlign: "center",
                boxShadow: "0 10px 25px rgba(139, 92, 246, 0.1)",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                position: "relative",
                overflow: "hidden",
                opacity: visibleSections["values-section"] ? 1 : 0,
                transform: visibleSections["values-section"]
                  ? "translateY(0)"
                  : "translateY(30px)",
                animation: visibleSections["values-section"]
                  ? `fadeInUp 0.6s ease-out 0.3s both`
                  : "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow =
                  "0 20px 40px rgba(139, 92, 246, 0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 10px 25px rgba(139, 92, 246, 0.1)";
              }}
            >
              <div style={{ fontSize: "4rem", marginBottom: "24px" }}>💎</div>
              <h3
                className="value-title"
                style={{
                  fontSize: "1.8rem",
                  fontWeight: 700,
                  marginBottom: "20px",
                  color: "#8b5cf6",
                  fontFamily:
                    "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                }}
              >
                Nilai Kami
              </h3>
              <p
                className="value-text"
                style={{
                  color: "#6b7280",
                  lineHeight: 1.6,
                  fontSize: "1rem",
                  fontWeight: 500,
                }}
              >
                Keberkahan, kesehatan, dan perlindungan—kami percaya bahwa Garam
                Ruqyah dapat memberikan manfaat yang luar biasa bagi tubuh dan
                jiwa.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default About;
