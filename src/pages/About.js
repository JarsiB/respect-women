import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import RespectHero from "../components/RespectHero";

function About() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <Navigation />

      {/* Hero Section */}
      <RespectHero
        title="About the Movement"
        subtitle="Discover the story behind our Respect Women initiative — where awareness meets action, and every voice matters."
        bgImage="https://tbcdn.talentbrew.com/company/35300/cms/img/og/motivational_v2.jpg"
      />

      {/* Main Content */}
      <main className="py-5 flex-grow-1">
        <div className="container">
          {/* Our Story */}
          <section data-aos="fade-up" className="mb-5">
            <h2 className="fw-bold mb-4" style={{ color: "#7B28B5" }}>
              Our Story
            </h2>
            <p className="fs-5 text-muted">
              The <strong>Respect Women</strong> movement started as a call to
              action — to create awareness, challenge stereotypes, and build a
              culture of equality. What began as a small community effort has
              grown into a nationwide campaign that empowers individuals to
              stand up for respect, inclusion, and compassion.
            </p>
            <p className="fs-5 text-muted">
              Through education, storytelling, and collaboration, we continue to
              inspire change and celebrate the strength of women across all
              walks of life.
            </p>
          </section>

          {/* Our Mission and Vision */}
          <section
            className="row align-items-center mb-5"
            data-aos="fade-right"
          >
            <div className="col-lg-6 mb-4 mb-lg-0">
              <img
                src="https://fieldedge.com/wp-content/uploads/2021/08/businessman-hand-holding-blocks.jpeg"
                alt="Mission"
                className="img-fluid rounded-4 shadow"
              />
            </div>
            <div className="col-lg-6">
              <h3 className="fw-bold mb-3" style={{ color: "#7B28B5" }}>
                Our Mission
              </h3>
              <p className="fs-5 text-muted">
                To create a world where every woman is respected, valued, and
                empowered — not just through words, but through action. We aim
                to raise awareness, inspire advocacy, and drive meaningful
                social change through education and engagement.
              </p>
            </div>
          </section>

          {/* Vision Section */}
          {/* Vision Section */}
          <section
            className="row align-items-center flex-lg-row-reverse mb-5"
            data-aos="fade-left"
          >
            <div className="col-lg-6 mb-4 mb-lg-0 text-center">
              <img
                src="https://static.vecteezy.com/system/resources/previews/014/880/209/non_2x/vision-for-success-ideas-businessman-s-perspective-for-future-planning-silhouette-of-man-holding-binoculars-on-mountain-peak-against-bright-sunlight-sky-background-free-photo.jpg"
                alt="Vision"
                className="img-fluid rounded-4 shadow"
                style={{
                  maxHeight: "350px", // ✅ reduced height
                  objectFit: "cover",
                  width: "100%",
                }}
              />
            </div>
            <div className="col-lg-6">
              <h3 className="fw-bold mb-3" style={{ color: "#7B28B5" }}>
                Our Vision
              </h3>
              <p className="fs-5 text-muted">
                We envision a society where gender equality is not a privilege
                but a reality. A place where women are celebrated for their
                strength, leadership, and contribution to building a better
                tomorrow.
              </p>
            </div>
          </section>

          {/* Core Values */}
          <section data-aos="zoom-in">
            <h3
              className="fw-bold mb-4 text-center"
              style={{ color: "#7B28B5" }}
            >
              Our Core Values
            </h3>
            <div className="row g-4">
              {[
                {
                  title: "Empowerment",
                  text: "We believe in equipping women with the confidence, skills, and opportunities to lead and succeed.",
                },
                {
                  title: "Equality",
                  text: "We strive for a fair and inclusive society where every individual has equal rights and respect.",
                },
                {
                  title: "Empathy",
                  text: "We listen, understand, and act with compassion to create lasting positive change.",
                },
              ].map((item, i) => (
                <div key={i} className="col-md-4">
                  <div className="card border-0 shadow-sm h-100 text-center p-4">
                    <div
                      className="icon mb-3"
                      style={{
                        fontSize: "2rem",
                        color: "#7B28B5",
                      }}
                    >
                      💜
                    </div>
                    <h5 className="fw-semibold mb-2">{item.title}</h5>
                    <p className="text-muted">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default About;
