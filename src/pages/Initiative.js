import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { Target, Heart, Users, BookOpen } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
const Initiative = () => {
  const initiatives = [
    {
      icon: Target,
      title: "Our Mission",
      description:
        "To create a society where women are respected, valued, and empowered to reach their full potential through education, awareness, and advocacy.",
    },
    {
      icon: Heart,
      title: "Our Vision",
      description:
        "A world where every woman lives with dignity, safety, and equal opportunities, free from discrimination and violence.",
    },
    {
      icon: Users,
      title: "Community Building",
      description:
        "We bring together diverse communities to foster dialogue, understanding, and collaborative action for women's rights and empowerment.",
    },
    {
      icon: BookOpen,
      title: "Education & Awareness",
      description:
        "Through workshops, campaigns, and resources, we educate communities about gender equality, respect, and women's contributions to society.",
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

      <section
        className="position-relative d-flex align-items-center justify-content-center text-center text-white"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/originals/2c/b5/de/2cb5debc01126e5d608808482f65374b.jpg')",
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
            background:
              "linear-gradient(to bottom right, rgba(123,40,181,0.7), rgba(40,0,90,0.7))",
          }}
        ></div>

        {/* Content */}
        <div className="position-relative container " data-aos="zoom-in" style={{marginTop:"120px"}}>
          <span
            className="fw-semibold d-block mb-3"
            style={{
              fontSize: "1rem",
              color: "#fff",
              letterSpacing: "2px",
            }}
          >
            # CELEBRATING HER
          </span>

          <h1
            className="display-4 fw-bold mb-3"
            style={{ color: "#fff", textShadow: "0 4px 10px rgba(0,0,0,0.4)" }}
          >
            Respect. Empower. Inspire.
          </h1>

          <p
            className="lead mx-auto"
            style={{ maxWidth: "720px", color: "#f3e5f5" }}
          >
            Together, we are building a movement that uplifts women, champions
            equality, and redefines empowerment for a brighter tomorrow.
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
              Learn More
            </button>
          </div>
        </div>
      </section>
      <main className="pt-7 pb-5 flex-grow-1" style={{ paddingTop: "50px" }}>
        <div className="container">
          {/* Header */}
          <div className="text-center mb-5">
            <h1
              className="display-5 fw-bold mb-3"
              style={{ color: "#7B28B5" }}
              data-aos="zoom-in"
            >
              Our Initiative
            </h1>
            <p
              className="fs-5 mx-auto text-muted"
              style={{ maxWidth: "900px" }}
              data-aos="zoom-in"
            >
              Founded on the principles of equality and respect, our initiative
              strives to create lasting change through education, advocacy, and
              community engagement.
            </p>
          </div>

          {/* Initiative Cards */}
          <div
            className="row justify-content-center g-4 mb-5"
            data-aos="fade-up"
            data-aos-duration="3000"
          >
            {initiatives.map((initiative, index) => (
              <div className="col-12 col-md-6 d-flex" key={index}>
                <div
                  className="card shadow-lg border-0 w-100"
                  style={{
                    minHeight: "260px",
                    borderRadius: "20px",
                  }}
                >
                  <div className="card-body p-4 d-flex flex-column justify-content-start">
                    <div
                      className="d-flex align-items-center justify-content-center mb-3 rounded-circle"
                      style={{
                        width: "64px",
                        height: "64px",
                        backgroundColor: "#7B28B5",
                      }}
                    >
                      <initiative.icon className="text-white" size={32} />
                    </div>
                    <h3 className="h5 fw-bold mb-3">{initiative.title}</h3>
                    <p className="text-muted mb-0">{initiative.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* About Founders */}
          <div
            className="card shadow-lg border-0 mb-5"
            style={{
              background:
                "linear-gradient(to bottom right, rgba(123,40,181,0.1), rgba(90,15,200,0.1))",
            }}
          >
            <div className="card-body p-4 p-md-5">
              <h2 className="h3 fw-bold mb-3">About Our Founders</h2>
              <p className="fs-5 text-muted mb-3">
                The Respect Women initiative was founded by a diverse group of
                activists, educators, and community leaders who recognized the
                urgent need for systemic change in how society views and treats
                women.
              </p>
              <p className="fs-5 text-muted">
                Since our inception, we have worked tirelessly to create
                programs that educate, empower, and elevate women from all walks
                of life. Our team is committed to building a movement that
                transcends borders, cultures, and generations, united by a
                common goal: respect and equality for all women.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Initiative;
