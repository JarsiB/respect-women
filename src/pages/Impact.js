import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaUsers, FaChalkboardTeacher, FaHandshake } from "react-icons/fa";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import RespectHero from "../components/RespectHero";

function Impact() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <Navigation />

      {/* Hero Section */}
      <RespectHero
        title="Our Impact"
        subtitle="Celebrating milestones and stories that have transformed lives and communities."
        bgImage="https://images.unsplash.com/photo-1506784983877-45594efa4cbe"
      />

      {/* Main Content */}
      <main className="py-5 flex-grow-1">
        <div className="container">
          {/* Intro */}
          <section data-aos="fade-up" className="mb-5 text-center">
            <p
              className="fs-5 text-muted mx-auto"
              style={{ maxWidth: "800px" }}
            >
              Since inception, we’ve organized workshops, awareness drives, and
              campaigns that reached thousands of individuals. Each success
              story brings us closer to a respectful and inclusive society.
            </p>
          </section>

          {/* ✅ Common Impact Section */}
          <section data-aos="zoom-in" className="mb-5">
            <div className="row g-4 text-center">
              {[
                {
                  icon: <FaChalkboardTeacher size={40} color="#7B28B5" />,
                  title: "Workshops Conducted",
                  count: "150+",
                  desc: "Empowering communities through educational sessions and discussions.",
                },
                {
                  icon: <FaUsers size={40} color="#7B28B5" />,
                  title: "Lives Impacted",
                  count: "10,000+",
                  desc: "Individuals reached through awareness programs and social media campaigns.",
                },
                {
                  icon: <FaHandshake size={40} color="#7B28B5" />,
                  title: "Collaborations",
                  count: "50+",
                  desc: "Partnering with NGOs and local organizations to create sustainable impact.",
                },
              ].map((item, i) => (
                <div key={i} className="col-md-4">
                  <div className="card border-0 shadow-sm h-100 p-4">
                    <div className="mb-3">{item.icon}</div>
                    <h5 className="fw-bold mb-1">{item.title}</h5>
                    <h3 className="fw-bold" style={{ color: "#7B28B5" }}>
                      {item.count}
                    </h3>
                    <p className="text-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Additional Story Section */}
          <section className="text-center" data-aos="fade-up">
            <h3 className="fw-bold mb-3" style={{ color: "#7B28B5" }}>
              Inspiring Change Together
            </h3>
            <p
              className="fs-5 text-muted mx-auto"
              style={{ maxWidth: "800px" }}
            >
              Every campaign, every story, and every voice contributes to a
              collective transformation — one where respect, equality, and
              empowerment shape the foundation of our future.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Impact;
