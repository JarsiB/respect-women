import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import RespectHero from "../components/RespectHero";

function Events() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const events = [
    {
      date: "March 8, 2025",
      title: "International Women's Day Celebration",
      desc: "A full-day event celebrating achievements of women with workshops, talks, and performances promoting empowerment and equality.",
      img: "https://d3ndexcglzjlx2.cloudfront.net/app/uploads/2023/03/08092358/shutterstock_2125986245-resize.jpg",
    },
    {
      date: "June 15, 2025",
      title: "Respect in Education Workshop",
      desc: "Interactive training for teachers and students focusing on empathy, inclusion, and creating respectful classrooms.",
      img: "https://miro.medium.com/v2/resize:fit:840/1*4cy0WpamuKP24pvWYYY1VQ.png",
    },
    {
      date: "September 2, 2025",
      title: "Community Awareness Drive",
      desc: "A grassroots campaign reaching rural and urban communities to spread awareness about women’s rights and mutual respect.",
      img: "https://img.freepik.com/premium-photo/diverse-group-women-holding-hands-unity-women-day-strong-women-women-equality-day-8_962764-98878.jpg",
    },
  ];

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <Navigation />

      {/* Hero Section */}
      <RespectHero
        title="Workshops & Events"
        subtitle="Engage with our interactive events that inspire, educate, and empower."
        bgImage="https://images.unsplash.com/photo-1531058020387-3be344556be6"
      />

      {/* Main Section */}
      <main className="py-5 flex-grow-1">
        <div className="container">
          {/* Intro */}
          <section className="text-center mb-5" data-aos="fade-up">
            <h2 className="fw-bold mb-3" style={{ color: "#7B28B5" }}>
              Upcoming Events & Activities
            </h2>
            <p
              className="fs-5 text-muted mx-auto"
              style={{ maxWidth: "800px" }}
            >
              Join us at our interactive events designed to inspire, educate,
              and strengthen community awareness. Every event is a step towards
              a more equal and respectful world.
            </p>
          </section>

          {/* Events Timeline Section */}
          <section className="position-relative" data-aos="fade-up">
            <div
              className="timeline-line"
              style={{
                position: "absolute",
                left: "50%",
                top: "0",
                bottom: "0",
                width: "4px",
                background: "#7B28B5",
                transform: "translateX(-50%)",
              }}
            ></div>

            {events.map((event, index) => (
              <div
                key={index}
                className={`row align-items-center mb-5 ${
                  index % 2 === 0 ? "" : "flex-row-reverse"
                }`}
              >
                <div className="col-md-6 text-center" data-aos="zoom-in">
                  <img
                    src={event.img}
                    alt={event.title}
                    className="img-fluid rounded-4 shadow-sm"
                    style={{
                      width: "100%",
                      height: "300px",
                      objectFit: "cover",
                      borderRadius: "20px",
                    }}
                  />
                </div>

                <div
                  className="col-md-6"
                  data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
                >
                  <div
                    className="p-4 bg-white rounded-4 shadow-sm"
                    style={{ borderLeft: "5px solid #7B28B5" }}
                  >
                    <h6
                      className="fw-bold text-uppercase mb-2"
                      style={{ color: "#7B28B5" }}
                    >
                      {event.date}
                    </h6>
                    <h4 className="fw-bold mb-2">{event.title}</h4>
                    <p className="text-muted">{event.desc}</p>
                    <button
                      className="btn mt-2 px-4 py-2 fw-semibold"
                      style={{
                        backgroundColor: "#7B28B5",
                        color: "#fff",
                        borderRadius: "30px",
                      }}
                    >
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* CTA Section */}
          <section
            className="text-center mt-5 py-5 px-3 rounded-4 shadow-sm"
            data-aos="fade-up"
            style={{ backgroundColor: "#f7f1fc" }}
          >
            <h3 className="fw-bold mb-3" style={{ color: "#7B28B5" }}>
              Host an Event With Us
            </h3>
            <p
              className="fs-5 text-muted mx-auto"
              style={{ maxWidth: "750px" }}
            >
              Want to organize an awareness workshop in your school, college, or
              community? Partner with us to bring this movement closer to
              people.
            </p>
            <button
              className="btn mt-3 px-4 py-2 fw-semibold"
              style={{
                backgroundColor: "#7B28B5",
                color: "#fff",
                borderRadius: "30px",
              }}
            >
              Organize an Event
            </button>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Events;
