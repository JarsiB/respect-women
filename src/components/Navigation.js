// import React, { useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import logo from "../assets/r1.jpg";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import { useEffect } from "react";
// import "../App.css"

// const Navigation = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const location = useLocation();

//   const menuItems = [
//     { label: "Home", path: "/" },
//     {
//       label: "Initiative By",
//       path: "/initiative",
//       icon: "https://housing-images.n7net.in/0b8ad14c/c267f2ade9b8ee75ddff2ad5a732e3ad/v0/medium.jpg",
//     },
//     { label: "Reach Us", path: "/contact" },
//   ];

//   const isActive = (path) => location.pathname === path;
//  useEffect(() => {
//    AOS.init({
//      duration: 1000, // Animation duration (ms)
//      once: true, // Animation happens only once per element
//      easing: "ease-in-out",
//      offset: 120, // Trigger point from bottom
//    });
//  }, []);

//   return (
//     <nav
//       className="navbar fixed-top shadow-sm border-bottom"
//       style={{
//         backgroundColor: "rgba(255,255,255,1)",
//         backdropFilter: "blur(10px)",
//         zIndex: 1050,
//         padding: "0.75rem",
//       }}
//     >
//       <div className="container d-flex flex-column flex-lg-row align-items-center justify-content-between px-3">
//         {/* Logo Section */}
//         <Link
//           to="/"
//           className="text-decoration-none d-flex flex-column align-items-center text-dark"
//           style={{ lineHeight: "1.2" }}
//         >
//           <img
//             src={logo}
//             alt="Respect Women Logo"
//             style={{ height: "65px", width: "auto" }}
//             data-aos="zoom-in"
//           />

//           <span
//             className="fw-semibold"
//             style={{
//               fontSize: "0.85rem",
//               color: "#333",
//               marginTop: "2px",
//             }}
//             data-aos="zoom-in"
//           >
//             # CELEBRATING HER
//           </span>

//           {/* Initiative By + Logo */}
//           <div
//             className="d-flex align-items-center justify-content-center gap-2"
//             style={{ marginTop: "2px" }}
//           >
//             <span
//               className="fw-semibold"
//               style={{ fontSize: "0.85rem", color: "#333" }}
//               data-aos="zoom-in"
//             >
//               Initiative By
//             </span>
//             <img
//               src="https://housing-images.n7net.in/0b8ad14c/c267f2ade9b8ee75ddff2ad5a732e3ad/v0/medium.jpg"
//               alt="Initiative By"
//               style={{ height: "55px", width: "auto" }}
//               data-aos="zoom-in"
//             />
//           </div>
//         </Link>

//         {/* Desktop Navigation */}
//         {/* <div
//           className="d-none d-lg-flex align-items-center gap-4"
//           style={{ marginTop: "10px" }}
//           data-aos="zoom-in"
//         >
//           {menuItems.map((item) => (
//             <Link
//               key={item.path}
//               to={item.path}
//               className="fw-semibold text-decoration-none"
//               data-aos="zoom-in"
//               style={{
//                 fontSize: "1.2rem",
//                 transition: "color 0.2s ease",
//                 color: isActive(item.path) ? "#5A0FC8" : "#333",
//               }}
//               onMouseOver={(e) => (e.target.style.color = "#5A0FC8")}
//               onMouseOut={(e) =>
//                 (e.target.style.color = isActive(item.path)
//                   ? "#5A0FC8"
//                   : "#333")
//               }
//             >
//               {item.label}
//             </Link>
//           ))}
//         </div> */}
//         {/* Desktop Navigation - Creative Right Side */}
//         <div
//           className="d-none d-lg-flex align-items-center gap-3"
//           data-aos="zoom-in"
//           style={{ marginTop: "10px" }}
//         >
//           {menuItems.map((item) => (
//             <Link
//               key={item.path}
//               to={item.path}
//               className={`nav-pill ${isActive(item.path) ? "active" : ""}`}
//             >
//               {item.label}
//             </Link>
//           ))}
//         </div>

//         {/* Mobile Menu Button */}
//         <button
//           className="btn btn-outline-secondary d-lg-none"
//           onClick={() => setIsOpen(!isOpen)}
//           style={{
//             border: "none",
//             fontSize: "1.5rem",
//             color: "#333",
//             background: "transparent",
//           }}
//         >
//           {isOpen ? "✖" : "☰"}
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div
//           className="d-lg-none text-center py-3 border-top"
//           style={{ animation: "fadeIn 0.3s ease-in-out" }}
//         >
//           {menuItems.map((item) => (
//             <div key={item.path} className="my-2">
//               <Link
//                 to={item.path}
//                 onClick={() => setIsOpen(false)}
//                 className="fw-medium text-decoration-none d-block"
//                 style={{
//                   fontSize: "1.25rem",
//                   color: isActive(item.path) ? "#5A0FC8" : "#333",
//                 }}
//               >
//                 {item.label}
//                 {item.icon && (
//                   <img
//                     src={item.icon}
//                     alt={`${item.label} logo`}
//                     style={{
//                       height: "22px",
//                       width: "auto",
//                       marginLeft: "6px",
//                       marginTop: "4px",
//                     }}
//                   />
//                 )}
//               </Link>
//             </div>
//           ))}
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navigation;

import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/r1.jpg";
import AOS from "aos";
import "aos/dist/aos.css";
import "../App.css";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { label: "Home", path: "/" },
    {
      label: "Initiative By",
      path: "/initiative",
      icon: "https://housing-images.n7net.in/0b8ad14c/c267f2ade9b8ee75ddff2ad5a732e3ad/v0/medium.jpg",
    },
    { label: "Reach Us", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
      offset: 120,
    });
  }, []);

  return (
    <nav
      className="navbar fixed-top shadow-sm border-bottom"
      style={{
        backgroundColor: "white",
        backdropFilter: "blur(10px)",
        zIndex: 1050,
        padding: "0.75rem 1rem",
      }}
    >
      <div className="container d-flex align-items-center justify-content-between">
        {/* Left Section - Logo + Text */}
        <Link
          to="/"
          className="text-decoration-none d-flex flex-column align-items-center text-dark"
          data-aos="zoom-in"
          style={{ lineHeight: "1.2" }}
        >
          <img
            src={logo}
            alt="Respect Women Logo"
            style={{ height: "65px", width: "auto" }}
          />
          <span
            className="fw-semibold"
            style={{
              fontSize: "0.85rem",
              color: "#333",
              marginTop: "2px",
            }}
          >
            # CELEBRATING HER
          </span>

          <div className="d-flex align-items-center justify-content-center gap-2">
            <span
              className="fw-semibold"
              style={{ fontSize: "0.85rem", color: "#333" }}
            >
              Initiative By
            </span>
            <img
              src="https://housing-images.n7net.in/0b8ad14c/c267f2ade9b8ee75ddff2ad5a732e3ad/v0/medium.jpg"
              alt="Initiative By"
              style={{ height: "45px", width: "auto" }}
            />
          </div>
        </Link>

        {/* Right Section - Navigation */}
        <div
          className="d-none d-lg-flex align-items-center gap-4 float-animation"
          data-aos="fade-left"
        >
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link-item ${isActive(item.path) ? "active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle Button */}
        <button
          className="btn btn-outline-secondary d-lg-none"
          onClick={() => setIsOpen(!isOpen)}
          style={{
            border: "none",
            fontSize: "1.5rem",
            color: "#333",
            background: "transparent",
          }}
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div
          className="d-lg-none text-center py-3 border-top"
          style={{ animation: "fadeIn 0.3s ease-in-out" }}
        >
          {menuItems.map((item) => (
            <div key={item.path} className="my-2">
              <Link
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`fw-medium text-decoration-none d-block ${
                  isActive(item.path) ? "text-primary" : "text-dark"
                }`}
                style={{ fontSize: "1.25rem" }}
              >
                {item.label}
              </Link>
            </div>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navigation;
