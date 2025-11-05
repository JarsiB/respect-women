import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import RespectHero from "../components/RespectHero";
import { Venus, BookOpen, Handshake } from "lucide-react";

function Objectives() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const objectives = [
    {
      title: "Promote Gender Equality",
      text: "Encouraging communities to challenge bias, embrace inclusivity, and celebrate women’s achievements.",
      icon: <Venus size={36} color="#7B28B5" />,
    },
    {
      title: "Empower Through Education",
      text: "Supporting programs that provide education, mentorship, and opportunities for women’s growth.",
      icon: <BookOpen size={36} color="#7B28B5" />,
    },
    {
      title: "Strengthen Partnerships",
      text: "Collaborating with organizations, governments, and changemakers to drive long-term impact.",
      icon: <Handshake size={36} color="#7B28B5" />,
    },
  ];

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <Navigation />

      {/* Hero Section */}
      <RespectHero
        title="Our Objectives"
        subtitle="We strive to create meaningful impact through education, empowerment, and equality."
        bgImage="https://images8.alphacoders.com/129/thumb-1920-1292335.jpg"
      />

      {/* Main Content */}
      <main className="py-5 flex-grow-1">
        <div className="container">
          {/* Overview Section */}
          <section data-aos="fade-up" className="mb-5 text-center">
            <h2 className="fw-bold mb-4" style={{ color: "#7B28B5" }}>
              What Drives Us
            </h2>
            <p
              className="fs-5 text-muted mx-auto"
              style={{ maxWidth: "800px" }}
            >
              The <strong>Respect Women</strong> movement is guided by clear and
              measurable objectives. Every initiative we take aims to uplift
              women, build awareness, and promote social equality at all levels.
            </p>
          </section>

          {/* Objective Cards */}
          <section data-aos="zoom-in" className="mb-5">
            <div className="row g-4">
              {objectives.map((item, i) => (
                <div key={i} className="col-md-4">
                  <div className="card border-0 shadow-sm h-100 text-center p-4">
                    <div className="mb-3">{item.icon}</div>
                    <h5 className="fw-semibold mb-2">{item.title}</h5>
                    <p className="text-muted">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Empowerment Initiative Section */}
          <section
            className="row align-items-center mb-5"
            data-aos="fade-right"
          >
            <div className="col-lg-6 mb-4 mb-lg-0">
              <img
                src="https://cdn1.outreachmagazine.com/wp-content/uploads/2021/04/21_0402_Leadership_How-To-Create-A-Culture-of-Empowerment-Without-Entitlement_1021x640.jpg"
                alt="Empowerment"
                className="img-fluid rounded-4 shadow"
                style={{
                  maxHeight: "350px",
                  objectFit: "cover",
                  width: "100%",
                }}
              />
            </div>
            <div className="col-lg-6">
              <h3 className="fw-bold mb-3" style={{ color: "#7B28B5" }}>
                Empowerment in Action
              </h3>
              <p className="fs-5 text-muted">
                Our programs empower women through skill development, leadership
                training, and entrepreneurship. We believe in providing the
                tools and opportunities women need to thrive and lead with
                confidence.
              </p>
            </div>
          </section>

          {/* Long-Term Impact Section */}
          <section
            className="row align-items-center flex-lg-row-reverse mb-5"
            data-aos="fade-left"
          >
            <div className="col-lg-6 mb-4 mb-lg-0">
              <img
                src="https://www.retailbiz.com.au/wp-content/uploads/2022/10/OpEd-The-recipe-for-retail-business-success-and-team-engagement-iStock-1329476227.jpg?w=800&h=600&crop=1"
                alt="Impact"
                className="img-fluid rounded-4 shadow"
                style={{
                  maxHeight: "350px",
                  objectFit: "cover",
                  width: "100%",
                }}
              />
            </div>
            <div className="col-lg-6">
              <h3 className="fw-bold mb-3" style={{ color: "#7B28B5" }}>
                Building Long-Term Impact
              </h3>
              <p className="fs-5 text-muted">
                We aim for sustainable impact through continuous awareness
                programs, policy advocacy, and partnerships that strengthen
                communities for generations.
              </p>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Objectives;
