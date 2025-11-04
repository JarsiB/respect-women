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

const Footer = () => {
  return (
    <footer
      //   style={{
      //     background:
      //       "linear-gradient(to bottom right, rgba(123,40,181,0.05), rgba(90,15,200,0.05))",
      //   }}
      className="pt-5 pb-5 border-top"
    >
      <div className="container">
        <div className="row gy-4">
          {/* About */}
          <div className="col-12 col-md-6 col-lg-3">
            <h3
              className="fw-bold mb-3"
              style={{
                background: "linear-gradient(to right, #7B28B5, #5A0FC8)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              Respect Women
            </h3>
            <p className="text-muted mb-3">
              Empowering women through awareness, education, and action.
              Together we create a world of respect and equality.
            </p>
            <div className="d-flex gap-2">
              <a
                href="#"
                className="d-inline-flex align-items-center justify-content-center p-2 rounded-circle"
                style={{ backgroundColor: "rgba(123,40,181,0.1)" }}
              >
                <Facebook size={18} style={{ color: "#7B28B5" }} />
              </a>
              <a
                href="#"
                className="d-inline-flex align-items-center justify-content-center p-2 rounded-circle"
                style={{ backgroundColor: "rgba(123,40,181,0.1)" }}
              >
                <Twitter size={18} style={{ color: "#7B28B5" }} />
              </a>
              <a
                href="#"
                className="d-inline-flex align-items-center justify-content-center p-2 rounded-circle"
                style={{ backgroundColor: "rgba(123,40,181,0.1)" }}
              >
                <Instagram size={18} style={{ color: "#7B28B5" }} />
              </a>
              <a
                href="#"
                className="d-inline-flex align-items-center justify-content-center p-2 rounded-circle"
                style={{ backgroundColor: "rgba(123,40,181,0.1)" }}
              >
                <Linkedin size={18} style={{ color: "#7B28B5" }} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-12 col-md-6 col-lg-3">
            <h4 className="fw-semibold mb-3">Quick Links</h4>
            <ul className="list-unstyled">
              <li>
                <Link
                  to="/initiative"
                  className="text-muted text-decoration-none"
                >
                  Initiative By
                </Link>
              </li>
              <li>
                <Link to="/stories" className="text-muted text-decoration-none">
                  Inspiring Stories
                </Link>
              </li>
              <li>
                <Link
                  to="/achievers"
                  className="text-muted text-decoration-none"
                >
                  Achievers
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-muted text-decoration-none">
                  Events
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="col-12 col-md-6 col-lg-3">
            <h4 className="fw-semibold mb-3">Resources</h4>
            <ul className="list-unstyled">
              <li>
                <Link to="/news" className="text-muted text-decoration-none">
                  News & Updates
                </Link>
              </li>
              <li>
                <Link
                  to="/supporters"
                  className="text-muted text-decoration-none"
                >
                  Supporters Voice
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-muted text-decoration-none">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted text-decoration-none">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-12 col-md-6 col-lg-3">
            <h4 className="fw-semibold mb-3">Contact Info</h4>
            <ul className="list-unstyled">
              <li className="d-flex align-items-start mb-2 text-muted">
                <Mail
                  size={18}
                  className="me-2 "
                  style={{ color: "#7B28B5" }}
                />
                <span>Your Email</span>
              </li>
              <li className="d-flex align-items-start mb-2 text-muted">
                <Phone
                  size={18}
                  className="me-2 "
                  style={{ color: "#7B28B5" }}
                />
                <span>Your Mobile Number</span>
              </li>
              <li className="d-flex align-items-start mb-2 text-muted">
                <MapPin
                  size={18}
                  className="me-2 "
                  style={{ color: "#7B28B5" }}
                />
                <span>Your Address</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-top mt-4 pt-3 text-center text-muted small">
          &copy; {new Date().getFullYear()} Respect Women . All rights
          reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
