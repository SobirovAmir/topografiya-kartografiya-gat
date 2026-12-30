import { NavLink } from "react-router-dom";
import { ArrowUpRight, GraduationCap, ArrowUp } from "lucide-react";
import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { path: "/", label: "Bosh sahifa" },
    { path: "/materials", label: "Ma'ruzalar" },
    { path: "/tests", label: "Testlar" },
    { path: "/resources", label: "Manbalar" },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bottom-footer">
      <div className="footer-content">
        {/* BRAND */}
        <div className="footer-main">
          <div className="footer-logo">
            <div className="footer-logo-icon">
              <img src="/Logo.png" alt="Logo" />
            </div>

            <div className="footer-brand-text">
              <strong>TOPOGRAFIYA</strong>
              <span>KARTOGRAFIYA VA GAT</span>
            </div>
          </div>

          <p className="footer-description">
            Topografiya, kartografiya va geografik axborot tizimlari bo'yicha
            elektron o'quv qo'llanma. Zamonaviy geografik bilimlarni o'rganish
            platformasi.
          </p>

          {/* AUTHOR */}
          <div className="footer-author">
            <GraduationCap size={22} />

            <div className="footer-author-info">
              <span className="footer-author-name">
                Muallif: <strong>Sabirova Nilufar Tairovna</strong>
              </span>

              <p className="footer-author-position">
                Sharof Rashidov nomidagi Samarqand davlat universiteti
                Geografiya va tabiiy resurslar kafedrasi dotsenti.
              </p>
            </div>
          </div>
        </div>

        {/* NAVIGATION */}
        <div className="footer-navigation">
          <h3>TEZKOR HAVOLALAR</h3>

          <div className="footer-links">
            {footerLinks.map((link) => (
              <NavLink key={link.path} to={link.path}>
                {link.label}
                <ArrowUpRight size={14} />
              </NavLink>
            ))}
          </div>
        </div>

        {/* BACK TO TOP */}
        <button
          className="footer-top-button"
          onClick={scrollToTop}
          aria-label="Yuqoriga qaytish"
        >
          <ArrowUp size={19} />
          <span>Yuqoriga</span>
        </button>
      </div>

      {/* DIVIDER */}
      <div className="footer-divider"></div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>
          © {currentYear} <strong>TOPOGRAFIYA VA GAT</strong>. Barcha huquqlar
          himoyalangan.
        </p>

        <p className="footer-bottom-right">ILM • TEXNOLOGIYA • TARAQQIYOT</p>
      </div>
    </footer>
  );
};

export default Footer;
