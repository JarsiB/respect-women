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
import logo from "../assets/r2.png";
import AOS from "aos";
import "aos/dist/aos.css";
import "../App.css";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
    const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // const menuItems = [
  //   { label: "Home", path: "/" },
  //   {
  //     label: "Initiative By",
  //     path: "/initiative",
  //     icon: "https://housing-images.n7net.in/0b8ad14c/c267f2ade9b8ee75ddff2ad5a732e3ad/v0/medium.jpg",
  //   },
  //   { label: "Reach Us", path: "/contact" },
  // ];

  const menuItems = [
    { label: "Home", path: "/" },
    {
      label: "Respect Women",
      // path: "/respect-women",
      image:
        "https://parade.com/.image/t_share/MTkwNTgwODMzMjE2NjM2MDI5/respect-quotes-1-jpg.jpg", // (you can use your purple logo or another banner)
      mega: [
        {
          title: "Our Vision",
          links: [
            { label: "About the Movement", path: "/" },
            { label: "Objectives", path: "/" },
            { label: "Our Impact", path: "/" },
          ],
        },
        {
          title: "Get Involved",
          links: [
            { label: "Join the Campaign", path: "/" },
            { label: "Volunteer with Us", path: "/" },
            { label: "Partner Organizations", path: "/" },
          ],
        },
        {
          title: "Resources",
          links: [
            { label: "Awareness Materials", path: "/" },
            { label: "Workshops & Events", path: "/" },
            { label: "Contact Support", path: "/" },
          ],
        },
      ],
      // mega: [
      //   {
      //     title: "Our Vision",
      //     links: [
      //       { label: "About the Movement", path: "/About" },
      //       { label: "Objectives", path: "/objectives" },
      //       { label: "Our Impact", path: "/impact" },
      //     ],
      //   },
      //   {
      //     title: "Get Involved",
      //     links: [
      //       { label: "Join the Campaign", path: "/join" },
      //       { label: "Volunteer with Us", path: "/volunteer" },
      //       { label: "Partner Organizations", path: "/partners" },
      //     ],
      //   },
      //   {
      //     title: "Resources",
      //     links: [
      //       { label: "Awareness Materials", path: "/resources" },
      //       { label: "Workshops & Events", path: "/events" },
      //       { label: "Contact Support", path: "/contact" },
      //     ],
      //   },
      // ],
    },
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
    // <nav
    //   className="navbar fixed-top shadow-sm border-bottom"
    //   style={{
    //     backgroundColor: "white",
    //     backdropFilter: "blur(10px)",
    //     zIndex: 1050,
    //     padding: "0.75rem 1rem",
    //   }}
    // >
    //   <div className="container d-flex align-items-center justify-content-between">
    //     {/* Left Section - Logo + Text */}
    //     <Link
    //       to="/"
    //       className="text-decoration-none d-flex flex-column align-items-center text-dark"
    //       data-aos="zoom-in"
    //       style={{ lineHeight: "1.2" }}
    //     >
    //       <img
    //         src={logo}
    //         alt="Respect Women Logo"
    //         style={{ height: "65px", width: "auto" }}
    //       />
    //       <span
    //         className="fw-semibold"
    //         style={{
    //           fontSize: "0.85rem",
    //           color: "#333",
    //           marginTop: "2px",
    //         }}
    //       >
    //         # CELEBRATING HER
    //       </span>

    //       <div className="d-flex align-items-center justify-content-center gap-2">
    //         <span
    //           className="fw-semibold"
    //           style={{ fontSize: "0.85rem", color: "#333" }}
    //         >
    //           Initiative By
    //         </span>
    //         <img
    //           src="https://housing-images.n7net.in/0b8ad14c/c267f2ade9b8ee75ddff2ad5a732e3ad/v0/medium.jpg"
    //           alt="Initiative By"
    //           style={{ height: "45px", width: "auto" }}
    //         />
    //       </div>
    //     </Link>

    //     {/* Right Section - Navigation */}
    //     <div
    //       className="d-none d-lg-flex align-items-center gap-4 float-animation"
    //       data-aos="fade-left"
    //     >
    //       {menuItems.map((item) => (
    //         <Link
    //           key={item.path}
    //           to={item.path}
    //           className={`nav-link-item ${isActive(item.path) ? "active" : ""}`}
    //         >
    //           {item.label}
    //         </Link>
    //       ))}
    //     </div>

    //     {/* Mobile Toggle Button */}
    //     <button
    //       className="btn btn-outline-secondary d-lg-none"
    //       onClick={() => setIsOpen(!isOpen)}
    //       style={{
    //         border: "none",
    //         fontSize: "1.5rem",
    //         color: "#333",
    //         background: "transparent",
    //       }}
    //     >
    //       {isOpen ? "✖" : "☰"}
    //     </button>
    //   </div>

    //   {/* Mobile Dropdown Menu */}
    //   {isOpen && (
    //     <div
    //       className="d-lg-none text-center py-3 border-top"
    //       style={{ animation: "fadeIn 0.3s ease-in-out" }}
    //     >
    //       {menuItems.map((item) => (
    //         <div key={item.path} className="my-2">
    //           <Link
    //             to={item.path}
    //             onClick={() => setIsOpen(false)}
    //             className={`fw-medium text-decoration-none d-block ${
    //               isActive(item.path) ? "text-primary" : "text-dark"
    //             }`}
    //             style={{ fontSize: "1.25rem" }}
    //           >
    //             {item.label}
    //           </Link>
    //         </div>
    //       ))}
    //     </div>
    //   )}
    // </nav>
    // <nav
    //   className="navbar fixed-top shadow-lg border-0 rounded-4"
    //   style={{
    //     background: "rgba(255, 255, 255, 0.3)",
    //     backdropFilter: "blur(15px)",
    //     boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
    //     margin: "10px",
    //     padding: "0.25rem 1.5rem", // 🔹 reduced navbar height
    //     borderRadius: "20px",
    //     overflow: "visible", // allows logo to extend outside
    //   }}
    // >
    //   <div className="container d-flex align-items-center justify-content-between">
    //     <Link
    //       to="/"
    //       className="text-decoration-none d-flex flex-column align-items-center text-dark"
    //       style={{ lineHeight: "1.0", position: "relative" }}
    //     >
    //       {/* Main Logo */}
    //       <img
    //         src={logo}
    //         alt="Respect Women Logo"
    //         data-aos="zoom-in"
    //         style={{
    //           height: "180px", // 🔹 big logo
    //           width: "150px",
    //           position: "relative",
    //           top: "-25px", // 🔹 moves logo upward out of navbar
    //           objectFit: "contain",
    //           transition: "transform 0.3s ease",
    //         }}
    //       />

    //       {/* Tagline */}
    //       <span
    //         className="fw-semibold"
    //         style={{
    //           fontSize: "1rem",
    //           color: "#333",
    //           marginTop: "-80px",
    //         }}
    //         data-aos="zoom-in"
    //       >
    //         # CELEBRATING HER
    //       </span>

    //       {/* Initiative By */}
    //       <div
    //         className="d-flex align-items-center justify-content-center mt-1"
    //         data-aos="zoom-in"
    //       >
    //         <span
    //           className="fw-semibold"
    //           style={{
    //             fontSize: "1.2rem",
    //             color: "#444",
    //             marginRight: "6px",
    //           }}
    //         >
    //           Initiative By
    //         </span>
    //         <img
    //           src="https://housing-images.n7net.in/0b8ad14c/c267f2ade9b8ee75ddff2ad5a732e3ad/v0/medium.jpg"
    //           alt="Initiative By Logo"
    //           style={{
    //             height: "45px",
    //             width: "auto",
    //             borderRadius: "6px",
    //           }}
    //         />
    //       </div>
    //     </Link>

    //     {/* Desktop Menu */}
    //     {/* <div
    //       className="d-none d-lg-flex align-items-center gap-4"
    //       data-aos="fade-left"
    //     >
    //       {menuItems.map((item) => (
    //         <Link
    //           key={item.path}
    //           to={item.path}
    //           className={`nav-link-item position-relative ${
    //             isActive(item.path) ? "active" : ""
    //           }`}
    //           style={{
    //             fontWeight: "500",
    //             color: isActive(item.path) ? "#e91e63" : "#333",
    //             transition: "0.3s",
    //           }}
    //         >
    //           {item.label}
    //           <span
    //             className="position-absolute start-0 bottom-0 w-100"
    //             style={{
    //               height: "2px",
    //               background:
    //                 isActive(item.path) &&
    //                 "linear-gradient(90deg,#ff6ec4,#7873f5)",
    //               transition: "0.3s",
    //             }}
    //           ></span>
    //         </Link>
    //       ))}
    //     </div> */}

    //     <div
    //       className="d-none d-lg-flex align-items-center gap-4"
    //       data-aos="fade-left"
    //     >
    //       {menuItems.map((item) => (
    //         <div
    //           key={item.label}
    //           className="nav-item position-relative"
    //           style={{ padding: "0 15px" }}
    //         >
    //           <Link
    //             to={item.path}
    //             className="nav-link-item text-dark fw-semibold text-uppercase"
    //             style={{
    //               fontSize: "0.95rem", // 🔹 Reduced from 1.1rem
    //               paddingBottom: "6px",
    //               borderBottom: "2px solid transparent",
    //               transition: "all 0.3s ease",
    //               letterSpacing: "0.5px",
    //             }}
    //             onMouseEnter={(e) =>
    //               (e.target.style.borderBottom = "2px solid #7b1fa2")
    //             }
    //             onMouseLeave={(e) =>
    //               (e.target.style.borderBottom = "2px solid transparent")
    //             }
    //           >
    //             {item.label} ▾
    //           </Link>

    //           {/* Mega Menu */}
    //           {item.mega && (
    //             <div
    //               className="mega-menu position-absolute start-50 translate-middle-x shadow-lg"
    //               style={{
    //                 top: "100%",
    //                 left: "50%",
    //                 transform: "translateX(-50%)",
    //                 background: "rgba(255,255,255,0.97)",
    //                 backdropFilter: "blur(20px)",
    //                 borderRadius: "15px",
    //                 padding: "2.5rem 3rem",
    //                 minWidth: "1150px",
    //                 display: "none",
    //                 zIndex: "999",
    //                 boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    //               }}
    //             >
    //               <div className="row">
    //                 {/* Left Side — Links */}
    //                 <div className="col-md-8">
    //                   <div className="row">
    //                     {item.mega.map((col, i) => (
    //                       <div className="col-md-4 mb-4" key={i}>
    //                         <h6
    //                           className="fw-bold text-uppercase"
    //                           style={{
    //                             color: "#7b1fa2",
    //                             fontSize: "1.1rem",
    //                             marginBottom: "1rem",
    //                           }}
    //                         >
    //                           {col.title}
    //                         </h6>
    //                         {col.links.map((link, j) => (
    //                           <Link
    //                             to={link.path}
    //                             key={j}
    //                             className="d-block text-decoration-none text-dark mb-2"
    //                             style={{
    //                               fontSize: "1rem",
    //                               lineHeight: "1.6",
    //                               transition: "color 0.3s ease",
    //                               fontWeight: "500",
    //                             }}
    //                             onMouseEnter={(e) =>
    //                               (e.target.style.color = "#7b1fa2")
    //                             }
    //                             onMouseLeave={(e) =>
    //                               (e.target.style.color = "#333")
    //                             }
    //                           >
    //                             {link.label}
    //                           </Link>
    //                         ))}
    //                       </div>
    //                     ))}
    //                   </div>
    //                 </div>

    //                 {/* Right Side — Image */}
    //                 <div className="col-md-4 d-flex align-items-center justify-content-center">
    //                   <img
    //                     src={item.image}
    //                     alt={item.label}
    //                     style={{
    //                       width: "100%",
    //                       maxHeight: "250px",
    //                       borderRadius: "12px",
    //                       objectFit: "cover",
    //                       boxShadow: "0 4px 15px rgba(123,31,162,0.3)",
    //                     }}
    //                   />
    //                 </div>
    //               </div>
    //             </div>
    //           )}
    //         </div>
    //       ))}
    //     </div>

    //     {/* Mobile Toggle */}
    //     <button
    //       className="btn d-lg-none"
    //       onClick={() => setIsOpen(!isOpen)}
    //       style={{
    //         fontSize: "1.8rem",
    //         color: "#333",
    //         background: "transparent",
    //         border: "none",
    //       }}
    //     >
    //       {isOpen ? "✖" : "☰"}
    //     </button>
    //   </div>

    //   {/* Mobile Dropdown */}
    //   {isOpen && (
    //     <div
    //       className="d-lg-none text-center py-3 border-top"
    //       style={{
    //         background: "rgba(255,255,255,0.8)",
    //         backdropFilter: "blur(10px)",
    //         borderRadius: "0 0 20px 20px",
    //         animation: "fadeIn 0.4s ease-in-out",
    //       }}
    //     >
    //       {menuItems.map((item) => (
    //         <div key={item.path} className="my-2">
    //           <Link
    //             to={item.path}
    //             onClick={() => setIsOpen(false)}
    //             className={`fw-medium text-decoration-none d-block ${
    //               isActive(item.path) ? "text-primary" : "text-dark"
    //             }`}
    //             style={{
    //               fontSize: "1.2rem",
    //               transition: "0.3s",
    //             }}
    //           >
    //             {item.label}
    //           </Link>
    //         </div>
    //       ))}
    //     </div>
    //   )}
    // </nav>
    <nav
      className="navbar fixed-top shadow-lg border-0 rounded-4"
      style={{
        background: isScrolled
          ? "rgba(255, 255, 255, 0.95)" // solid white when scrolled
          : "rgba(255, 255, 255, 0.3)", // transparent when top
        backdropFilter: isScrolled ? "blur(5px)" : "blur(15px)",
        boxShadow: isScrolled
          ? "0 4px 25px rgba(0, 0, 0, 0.15)"
          : "0 4px 20px rgba(0, 0, 0, 0.1)",
        // margin: "10px",
        padding: "0.2rem 1rem", // ↓ Reduced padding
        borderRadius: "20px",
        transition: "all 0.4s ease-in-out", // smooth color transition
        overflow: "visible",
        
      }}
    >
      <div className="container d-flex align-items-center justify-content-between">
        {/* ---- Logo + Text ---- */}
        <Link
          to="/"
          className="text-decoration-none d-flex flex-column align-items-center text-dark"
          style={{ lineHeight: "1.0", position: "relative" }}
        >
          <img
            src={logo}
            alt="Respect Women Logo"
            data-aos="zoom-in"
            style={{
              height: "180px",
              width: "150px",
              position: "relative",
              top: "-40px",
              objectFit: "contain",
              transition: "transform 0.3s ease",
            }}
          />
          <span
            className="fw-semibold"
            style={{
              fontSize: "1rem",
              color: isScrolled ? "#7b1fa2" : "#fff",
              marginTop: "-90px",
            }}
            data-aos="zoom-in"
          >
            # CELEBRATING HER
          </span>

          <div
            className="d-flex align-items-center justify-content-center mt-1"
            data-aos="zoom-in"
          >
            <span
              className="fw-semibold"
              style={{
                fontSize: "1.2rem",
                color: isScrolled ? "#7b1fa2" : "#fff",
                marginRight: "6px",
              }}
            >
              Initiative By
            </span>
            <span
              className="fw-semibold"
              style={{
                fontSize: "1rem",
                color: isScrolled ? "#ff5252" : "#fff", // redbrick highlight color
              }}
              data-aos="zoom-in"
            >
              REDBRICK
            </span>
          </div>
        </Link>

        {/* ---- Desktop Menu ---- */}
        <div
          className="d-none d-lg-flex align-items-center gap-4"
          data-aos="fade-left"
        >
          {menuItems.map((item) => (
            <div
              key={item.label}
              className="nav-item position-relative"
              style={{ padding: "0 15px" }}
              onMouseEnter={(e) => {
                const megaMenu = e.currentTarget.querySelector(".mega-menu");
                if (megaMenu) megaMenu.style.display = "block";
              }}
              onMouseLeave={(e) => {
                const megaMenu = e.currentTarget.querySelector(".mega-menu");
                if (megaMenu) megaMenu.style.display = "none";
              }}
            >
              {/* <Link
                to={item.path}
                className="nav-link-item fw-semibold text-uppercase"
                style={{
                  fontSize: "0.95rem",
                  paddingBottom: "6px",
                  borderBottom: "2px solid transparent",
                  transition: "all 0.3s ease",
                  letterSpacing: "0.5px",
                  color: isScrolled ? "#7b1fa2" : "#fff",
                }}
                onMouseEnter={(e) =>
                  (e.target.style.borderBottom = "2px solid #7b1fa2")
                }
                onMouseLeave={(e) =>
                  (e.target.style.borderBottom = "2px solid transparent")
                }
              >
                {item.label} {item.mega && "▾"}
              </Link> */}
              <Link
                to={item.path}
                className={`nav-link-item text-uppercase fw-semibold ${
                  isActive(item.path) ? "active" : ""
                }`}
                style={{
                  fontSize: "0.95rem",
                  letterSpacing: "1px",
                  padding: "0.75rem 0.5rem",
                  position: "relative",
                  textDecoration: "none",
                  color: isScrolled ? "#222" : "#fff",
                  transition: "color 0.3s ease",
                }}
              >
                {item.label} {item.mega && "▾"}
              </Link>

              {/* 🌸 Mega Menu (only for Respect Women) */}
              {item.mega && (
                <div
                  className="mega-menu position-absolute start-50 translate-middle-x shadow-lg"
                  style={{
                    top: "100%",
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "rgba(255,255,255,0.97)",
                    backdropFilter: "blur(20px)",
                    borderRadius: "15px",
                    padding: "2.5rem 3rem",
                    minWidth: "1150px",
                    display: "none",
                    zIndex: "999",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
                    animation: "fadeIn 0.3s ease",
                  }}
                >
                  <div className="row">
                    {/* Left — Menu Columns */}
                    <div className="col-md-8">
                      <div className="row">
                        {item.mega.map((col, i) => (
                          <div className="col-md-4 mb-4" key={i}>
                            <h6
                              className="fw-bold text-uppercase"
                              style={{
                                color: "#7b1fa2",
                                fontSize: "1.1rem",
                                marginBottom: "1rem",
                              }}
                            >
                              {col.title}
                            </h6>
                            {col.links.map((link, j) => (
                              <Link
                                to={link.path}
                                key={j}
                                className="d-block text-decoration-none mb-2"
                                style={{
                                  fontSize: "1rem",
                                  lineHeight: "1.6",
                                  color: "#333",
                                  fontWeight: "500",
                                  transition: "color 0.3s ease",
                                }}
                                onMouseEnter={(e) =>
                                  (e.target.style.color = "#7b1fa2")
                                }
                                onMouseLeave={(e) =>
                                  (e.target.style.color = "#333")
                                }
                              >
                                {link.label}
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right — Image */}
                    <div className="col-md-4 d-flex align-items-center justify-content-center">
                      <img
                        src={item.image}
                        alt={item.label}
                        style={{
                          width: "100%",
                          maxHeight: "250px",
                          borderRadius: "12px",
                          objectFit: "cover",
                          boxShadow: "0 4px 15px rgba(123,31,162,0.3)",
                        }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ---- Mobile Toggle ---- */}
        <button
          className="btn d-lg-none"
          onClick={() => setIsOpen(!isOpen)}
          style={{
            fontSize: "1.8rem",
            color: "#333",
            background: "transparent",
            border: "none",
          }}
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* ---- Mobile Menu ---- */}
      {isOpen && (
        <div
          className="d-lg-none text-center py-3 border-top"
          style={{
            background: "rgba(255,255,255,0.8)",
            backdropFilter: "blur(10px)",
            borderRadius: "0 0 20px 20px",
            animation: "fadeIn 0.4s ease-in-out",
          }}
        >
          {menuItems.map((item) => (
            <div key={item.path} className="my-2">
              <Link
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`fw-medium text-decoration-none d-block ${
                  isActive(item.path) ? "text-primary" : "text-dark"
                }`}
                style={{
                  fontSize: "1.2rem",
                  transition: "0.3s",
                }}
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
