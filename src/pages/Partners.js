import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import RespectHero from "../components/RespectHero";

function Partners() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const partners = [
    {
      name: "WomenRise Foundation",
      logo: "https://i.pinimg.com/originals/cb/b6/47/cbb6476c6ac31835f0b42accb9fb209f.jpg",
    },
    {
      name: "EduEmpower",
      logo: "https://www.hindustantimes.com/ht-img/img/2023/12/11/550x309/IMG_0422_1702289673040_1702289679191.jpeg",
    },
    {
      name: "Global Voices",
      logo: "https://img.freepik.com/premium-photo/woman-megaphone-voice-freedom-speech-assertive-courageous-outspoken-female-standing_590464-260540.jpg?w=2000",
    },
    {
      name: "BrightFuture",
      logo: "https://img.freepik.com/premium-photo/concept-photo-road-dawn-path-leading-bright-future_854723-18970.jpg",
    },
  ];

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <Navigation />

      {/* Hero Section */}
      <RespectHero
        title="Our Global Partners"
        subtitle="Working hand-in-hand with organizations that believe in equality and empowerment."
        bgImage="https://iso.500px.com/wp-content/uploads/2015/07/maxcover.jpeg"
      />

      {/* Main Section */}
      <main className="py-5 flex-grow-1 bg-white">
        <div className="container">
          {/* Intro Split Section */}
          <section className="row align-items-center mb-5" data-aos="fade-up">
            <div className="col-md-5 mb-4 mb-md-0">
              <h2 className="fw-bold mb-3" style={{ color: "#7B28B5" }}>
                United for a Common Goal
              </h2>
              <p className="text-muted fs-5">
                We’re proud to collaborate with like-minded organizations that
                empower women and build respectful communities around the world.
                These partnerships strengthen our mission and expand our impact.
              </p>
            </div>

            {/* Scrolling Logos Section */}
            <div className="col-md-7">
              <div
                className="partner-slider d-flex align-items-center"
                style={{
                  overflow: "hidden",
                  position: "relative",
                  whiteSpace: "nowrap",
                }}
              >
                <div
                  className="scroll-track"
                  style={{
                    display: "inline-flex",
                    animation: "scroll 25s linear infinite",
                  }}
                >
                  {partners.concat(partners).map((partner, i) => (
                    <div
                      key={i}
                      className="mx-5 d-flex flex-column align-items-center"
                    >
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        style={{
                          width: "220px",
                          height: "220px",
                          objectFit: "cover",
                          borderRadius: "20px",
                          boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
                          transition:
                            "transform 0.4s ease, box-shadow 0.4s ease",
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.transform = "scale(1.05)";
                          e.currentTarget.style.boxShadow =
                            "0 10px 28px rgba(0,0,0,0.25)";
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.transform = "scale(1)";
                          e.currentTarget.style.boxShadow =
                            "0 6px 20px rgba(0,0,0,0.15)";
                        }}
                      />
                      <small className="mt-3 fw-semibold text-muted">
                        {partner.name}
                      </small>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section data-aos="fade-up" className="text-center mt-5">
            <h3 className="fw-bold mb-3" style={{ color: "#7B28B5" }}>
              Want to Partner With Us?
            </h3>
            <p
              className="fs-5 text-muted mx-auto"
              style={{ maxWidth: "800px" }}
            >
              We’re always seeking new collaborations with organizations that
              share our vision of equality and empowerment. Join us to make a
              lasting impact.
            </p>
            <button
              className="btn mt-3 px-4 py-2 fw-semibold"
              style={{
                backgroundColor: "#7B28B5",
                color: "#fff",
                borderRadius: "30px",
              }}
            >
              Become a Partner
            </button>
          </section>
        </div>
      </main>

      <Footer />

      {/* Animation Keyframes */}
      <style>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

export default Partners;
