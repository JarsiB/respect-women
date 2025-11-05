import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import RespectHero from "../components/RespectHero";

function Join() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <Navigation />

      {/* Hero Section */}
      <RespectHero
        title="Join the Campaign"
        subtitle="Be part of a movement that champions respect, equality, and empowerment for women."
        bgImage="https://images.unsplash.com/photo-1522205408450-add114ad53fe"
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
              Join us in spreading awareness and supporting initiatives that
              bring change. Together, we can make respect a universal value.
            </p>
          </section>

          {/* ✅ Common Join Section with Bigger Images */}
          <section data-aos="zoom-in" className="mb-5">
            <div className="row g-4 text-center">
              {[
                {
                  img: "https://qldostomy.org.au/wp-content/uploads/2022/06/volunteers-standing-hands.jpg",
                  title: "Become a Volunteer",
                  desc: "Contribute your time and skills to make a lasting difference in your community.",
                },
                {
                  img: "https://static.vecteezy.com/system/resources/thumbnails/006/867/546/small_2x/team-work-hands-and-jig-saw-unite-with-power-is-a-good-team-of-successful-people-team-work-concept-photo.jpg",
                  title: "Collaborate with Us",
                  desc: "Partner with organizations, schools, and groups to create awareness and drive change together.",
                },
                {
                  img: "https://i5.walmartimages.com/asr/791d149f-5a58-48ed-973d-2d88f97d25b6_1.16564c73e3de779126c67d54185efdc1.png",
                  title: "Spread Awareness",
                  desc: "Share our message on social media and encourage others to take a stand for respect.",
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

          {/* CTA Section */}
          <section data-aos="fade-up" className="text-center">
            <h3 className="fw-bold mb-3" style={{ color: "#7B28B5" }}>
              Take the First Step
            </h3>
            <p
              className="fs-5 text-muted mx-auto"
              style={{ maxWidth: "800px" }}
            >
              Whether it’s volunteering, collaborating, or simply sharing our
              message — every action counts. Together, we can build a world
              where everyone is treated with dignity and respect.
            </p>
            <button
              className="btn mt-3 px-4 py-2 fw-semibold"
              style={{
                backgroundColor: "#7B28B5",
                color: "#fff",
                borderRadius: "30px",
              }}
            >
              Join Now
            </button>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Join;
