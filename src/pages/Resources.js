import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import RespectHero from "../components/RespectHero";

function Resources() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const materials = [
    {
      title: "Awareness Posters",
      desc: "Visually powerful posters designed to spark meaningful conversations about respect, safety, and empowerment in schools, offices, and communities.",
      img: "https://ih1.redbubble.net/image.901934584.6244/st,small,845x845-pad,1000x1000,f8f8f8.u2.jpg",
    },
    {
      title: "Educational Guides",
      desc: "Comprehensive guides and activity kits to educate people on gender sensitivity, inclusion, and respectful communication practices.",
      img: "https://bise.edu.in/wp-content/uploads/2023/07/promotion-women-education-blog-img-5-768x384.jpg",
    },
   
  ];

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <Navigation />

      {/* Hero Section */}
      <RespectHero
        title="Awareness Materials"
        subtitle="Practical and creative resources to help communities promote equality, empathy, and respect."
        bgImage="https://wpcenergy.org/images/2024/09/18/untitled-design-33.png"
      />

      {/* Main Section */}
      <main className="py-5 flex-grow-1 bg-white">
        <div className="container">
          {/* Intro Text */}
          <section className="text-center mb-5" data-aos="fade-up">
            <h2 className="fw-bold mb-3" style={{ color: "#7B28B5" }}>
              Inspire Change Through Knowledge
            </h2>
            <p
              className="fs-5 text-muted mx-auto"
              style={{ maxWidth: "800px" }}
            >
              Our awareness materials are crafted to empower communities with
              tools, visuals, and content that foster understanding and promote
              equality.
            </p>
          </section>

          {/* Alternating Info Sections */}
          {materials.map((item, index) => (
            <section
              key={index}
              className="row align-items-center mb-5"
              data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
            >
              <div
                className={`col-md-6 mb-4 mb-md-0 ${
                  index % 2 !== 0 ? "order-md-2" : ""
                }`}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="img-fluid rounded-4 shadow-sm"
                  style={{
                    width: "100%",
                    height: "320px",
                    objectFit: "cover",
                    borderRadius: "20px",
                  }}
                />
              </div>
              <div
                className={`col-md-6 ${
                  index % 2 !== 0 ? "order-md-1 text-md-end" : ""
                }`}
              >
                <h3 className="fw-bold mb-3" style={{ color: "#7B28B5" }}>
                  {item.title}
                </h3>
                <p className="fs-5 text-muted">{item.desc}</p>
                <button
                  className="btn mt-3 px-4 py-2 fw-semibold"
                  style={{
                    backgroundColor: "#7B28B5",
                    color: "#fff",
                    borderRadius: "30px",
                  }}
                >
                  Explore
                </button>
              </div>
            </section>
          ))}

          {/* CTA Section */}
          <section
            data-aos="fade-up"
            className="text-center mt-5 py-5 px-3 rounded-4 shadow-sm"
            style={{ backgroundColor: "#f8f5fc" }}
          >
            <h3 className="fw-bold mb-3" style={{ color: "#7B28B5" }}>
              Contribute a Resource
            </h3>
            <p
              className="fs-5 text-muted mx-auto"
              style={{ maxWidth: "700px" }}
            >
              Have educational material that aligns with our vision? Submit it
              and help others spread awareness and understanding.
            </p>
            <button
              className="btn mt-3 px-4 py-2 fw-semibold"
              style={{
                backgroundColor: "#7B28B5",
                color: "#fff",
                borderRadius: "30px",
              }}
            >
              Share Your Material
            </button>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Resources;
