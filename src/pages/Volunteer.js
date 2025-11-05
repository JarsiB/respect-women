import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import RespectHero from "../components/RespectHero";

function Volunteer() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <Navigation />

      {/* Hero Section */}
      <RespectHero
        title="Volunteer With Us"
        subtitle="Contribute your time, skills, and passion to empower women and spread awareness."
        bgImage="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca"
      />

      {/* Main Content */}
      <main className="py-5 flex-grow-1">
        <div className="container">
          {/* Intro Section */}
          <section data-aos="fade-up" className="mb-5 text-center">
            <p
              className="fs-5 text-muted mx-auto"
              style={{ maxWidth: "800px" }}
            >
              Volunteers are the heart of our campaign. You can help organize
              workshops, create educational content, or support field
              activities. Every contribution makes a difference toward building
              a respectful and equal world.
            </p>
          </section>

          {/* ✅ Common Volunteer Section */}
          <section data-aos="zoom-in" className="mb-5">
            <div className="row g-4 text-center">
              {[
                {
                  img: "https://img.freepik.com/premium-photo/diverse-group-women-holding-hands-unity-women-day-strong-women-women-equality-day-8_962764-98878.jpg",
                  title: "Community Outreach",
                  desc: "Engage directly with local communities, schools, and organizations to promote respect and awareness.",
                },
                {
                  img: "https://info.mssmedia.com/hubfs/Misc%20Images/60255e7341de62c988dd08aa_DigitalAdvertising.jpg#keepProtocol",
                  title: "Content & Campaigns",
                  desc: "Help design educational content, manage social media campaigns, and spread positive messages.",
                },
                {
                  img: "https://www.onlinekhabar.com/wp-content/uploads/2018/07/cancer-1.jpg",
                  title: "Event Support",
                  desc: "Assist in organizing workshops, seminars, and awareness events that empower individuals and groups.",
                },
              ].map((item, i) => (
                <div key={i} className="col-md-4">
                  <div className="card border-0 shadow-sm h-100 p-4">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="mb-4"
                      style={{
                        width: "180px",
                        height: "180px",
                        objectFit: "cover",
                        margin: "0 auto 20px",
                        display: "block",
                        borderRadius: "50%",
                        boxShadow: "0 6px 18px rgba(0, 0, 0, 0.15)",
                        border: "4px solid #fff",
                        transition: "transform 0.3s ease, box-shadow 0.3s ease",
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = "scale(1.05)";
                        e.currentTarget.style.boxShadow =
                          "0 8px 22px rgba(0,0,0,0.25)";
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = "scale(1)";
                        e.currentTarget.style.boxShadow =
                          "0 6px 18px rgba(0,0,0,0.15)";
                      }}
                    />
                    <h5 className="fw-bold mb-2">{item.title}</h5>
                    <p className="text-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ✅ CTA Section */}
          <section data-aos="fade-up" className="text-center">
            <h3 className="fw-bold mb-3" style={{ color: "#7B28B5" }}>
              Ready to Volunteer?
            </h3>
            <p
              className="fs-5 text-muted mx-auto"
              style={{ maxWidth: "800px" }}
            >
              Join our growing community of passionate volunteers working to
              create lasting social change. Whether online or on the ground,
              your efforts matter.
            </p>
            <button
              className="btn mt-3 px-4 py-2 fw-semibold"
              style={{
                backgroundColor: "#7B28B5",
                color: "#fff",
                borderRadius: "30px",
              }}
            >
              Sign Up to Volunteer
            </button>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Volunteer;
