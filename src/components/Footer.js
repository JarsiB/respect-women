import { Link } from "react-router-dom";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import logo from "../assets/r2.png";
import "../App.css";

const Footer = () => {
  return (
    <footer
      className="text-white d-flex align-items-center"
      style={{
        background: "linear-gradient(135deg, #5A0FC8, #7B28B5, #8C3BD8)",
        position: "relative",
        overflow: "hidden",
        minHeight: "60vh",
      }}
    >
      <style>{`
        .footer-link {
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          transition: all 0.3s ease;
        }
        .footer-link:hover {
          color: #fff;
          transform: translateX(5px);
        }
        .social-icon {
          background-color: rgba(255, 255, 255, 0.1);
          color: #fff;
          transition: all 0.3s ease;
        }
        .social-icon:hover {
          background-color: #fff;
          color: #7B28B5;
          transform: scale(1.15);
          box-shadow: 0 0 12px rgba(255, 255, 255, 0.4);
        }
        footer::before {
          content: "";
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(
            circle at center,
            rgba(255, 255, 255, 0.05) 0%,
            transparent 70%
          );
          animation: spin 20s linear infinite;
          z-index: 0;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="row gy-4">
          {/* About */}
          <div
            className="col-12 col-md-6 col-lg-3"
            style={{ marginTop: "-20px" }}
          >
            <img
              src={logo}
              alt="Respect Women Logo"
              className="mb-"
              style={{
                width: "160px",
                height: "auto",
                filter: "drop-shadow(0 0 8px rgba(255,255,255,0.3))",
                display: "block",
              }}
            />

            <p className="text-light" style={{ marginTop: "-50px" }}>
              Empowering women through awareness, education, and action.
              Together we create a world of respect and equality.
            </p>

            <div className="d-flex gap-2">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="d-inline-flex align-items-center justify-content-center p-2 rounded-circle social-icon"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-12 col-md-6 col-lg-3">
            <h4 className="fw-semibold mb-3 text-white">Quick Links</h4>
            <ul className="list-unstyled">
              {[
                { label: "Initiative By", path: "/initiative" },
                { label: "Inspiring Stories", path: "/stories" },
                { label: "Achievers", path: "/achievers" },
                { label: "Events", path: "/events" },
              ].map((item, i) => (
                <li key={i} className="mb-2">
                  <Link to={item.path} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="col-12 col-md-6 col-lg-3">
            <h4 className="fw-semibold mb-3 text-white">Resources</h4>
            <ul className="list-unstyled">
              {[
                { label: "News & Updates", path: "/news" },
                { label: "Supporters Voice", path: "/supporters" },
                { label: "Gallery", path: "/gallery" },
                { label: "Contact Us", path: "/contact" },
              ].map((item, i) => (
                <li key={i} className="mb-2">
                  <Link to={item.path} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-12 col-md-6 col-lg-3">
            <h4 className="fw-semibold mb-3 text-white">Contact Info</h4>
            <ul className="list-unstyled">
              <li className="d-flex align-items-start mb-2 text-light">
                <Mail size={18} className="me-2" />
                <span>Your Email</span>
              </li>
              <li className="d-flex align-items-start mb-2 text-light">
                <Phone size={18} className="me-2" />
                <span>Your Mobile Number</span>
              </li>
              <li className="d-flex align-items-start mb-2 text-light">
                <MapPin size={18} className="me-2" />
                <span>Your Address</span>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-4 pt-3 text-center small"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.2)",
            color: "rgba(255,255,255,0.7)",
          }}
        >
          © {new Date().getFullYear()} <strong>Respect Women</strong>. All
          rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
