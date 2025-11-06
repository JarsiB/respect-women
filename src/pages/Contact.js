import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      "Message Sent! Thank you for reaching out. We'll get back to you soon."
    );
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      details: "Your Email",
      // link: "mailto:contact@respectwomen.org",
    },
    {
      icon: Phone,
      title: "Call Us",
      details: "Your Mobile Number",
      // link: "tel:+15551234567",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: "Your Address",
      link: "#",
    },
    ];
     useEffect(() => {
       AOS.init({
         duration: 1000, // Animation duration (ms)
         once: true, // Animation happens only once per element
         easing: "ease-in-out",
         offset: 120, // Trigger point from bottom
       });
     }, []);


  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navigation />

      {/* 🌸 Hero Section */}
      <section
        className="position-relative d-flex align-items-center justify-content-center text-center text-white"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/originals/b3/45/f7/b345f7d9d2e732cc63da9a2e3db93da2.jpg')", // replace with your contact image
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "70vh",
          // marginTop: "90px",
        }}
      >
        {/* Overlay */}
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{
            background: "url('http://wallpapercave.com/wp/gobrQdR.jpg')",
          }}
        ></div>

        {/* Content */}
        <div className="position-relative container mt-5" data-aos="zoom-in">
          <span
            className="fw-semibold d-block mb-3"
            style={{
              fontSize: "1rem",
              color: "#fff",
              letterSpacing: "2px",
            }}
          >
            # CONNECT WITH US
          </span>

          <h1
            className="display-4 fw-bold mb-3"
            style={{ color: "#fff", textShadow: "0 4px 10px rgba(0,0,0,0.4)" }}
          >
            Get In Touch With Our Team
          </h1>

          <p
            className="lead mx-auto"
            style={{ maxWidth: "720px", color: "#f3e5f5" }}
          >
            We’re here to listen, support, and collaborate. Whether you have
            questions, feedback, or ideas — let’s start the conversation today.
          </p>

          <div className="mt-4" data-aos="fade-up">
            <button
              className="btn px-4 py-2 fw-semibold text-white"
              style={{
                background: "linear-gradient(90deg, #7B28B5, #D16BA5)",
                borderRadius: "30px",
                border: "none",
              }}
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

      <main className="pt-5 pb-5 flex-grow-1 ">
        <div className="container ">
          {/* Header */}
          <div className="text-center mb-5 ">
            <h1
              className="display-5 fw-bold mb-3  p-"
              style={{
                background: "linear-gradient(to right, #7B28B5, #B14BF4)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
              data-aos="zoom-in"
            >
              Reach Us
            </h1>
            <p
              className="fs-5 text-muted mx-auto"
              style={{ maxWidth: "800px" }}
              data-aos="zoom-in"
            >
              Have questions or want to get involved? We'd love to hear from
              you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          {/* Contact Info Cards */}
          <div className="row g-4 mb-5" data-aos="zoom-in">
            {contactInfo.map((info, index) => (
              <div className="col-md-4" key={index}>
                <div className="card border-0 shadow-lg h-100 text-center p-4">
                  <div
                    className="d-flex align-items-center justify-content-center mx-auto mb-3 rounded-circle"
                    style={{
                      width: "70px",
                      height: "70px",
                      background:
                        "linear-gradient(to bottom right, #7B28B5, #B14BF4)",
                    }}
                  >
                    <info.icon className="text-white" size={32} />
                  </div>
                  <h4 className="fw-bold mb-2">{info.title}</h4>
                  <a
                    href={info.link}
                    className="text-muted text-decoration-none"
                  >
                    {info.details}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div
            className="card shadow-lg border-0 mx-auto"
            style={{ maxWidth: "700px" }}
            data-aos="zoom-in"
          >
            <div className="card-body p-4 p-md-5">
              <h2 className="text-center fw-bold mb-4">Send Us a Message</h2>
              <form onSubmit={handleSubmit}>
                <div className="row g-4 mb-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Email *</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Subject *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="What is this about?"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Message *</label>
                  <textarea
                    className="form-control"
                    rows="5"
                    placeholder="Tell us more..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100 d-flex align-items-center justify-content-center gap-2"
                  style={{
                    background: "linear-gradient(to right, #7B28B5, #B14BF4)",
                    border: "none",
                  }}
                >
                  Send Message <Send size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
