// src/pages/Home.js
import React, { useState, useEffect } from "react";
import Navigation from "../components/Navigation";
// import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { BookOpen, Users, Heart, Award, Calendar } from "lucide-react";
import { MapPin, Clock } from "react-feather"; 
import { FaBook, FaStar, FaGlobe } from "react-icons/fa";
import { useInView } from "react-intersection-observer";
import logo from "../assets/rw.jpg";
import AOS from "aos";
import "aos/dist/aos.css";
// import { useEffect } from "react";
import "../App.css"
import Footer from "../components/Footer";
const slides = [
  {
    image:
      "https://png.pngtree.com/background/20230611/original/pngtree-colorful-art-painting-of-a-women-picture-image_3164784.jpg",
    // image:
    //   "https://wallpapers.com/images/hd/women-background-7707hoeyngzby23r.jpg",
    title: "Respect Women. Empower the Future.",
    description:
      "Empowering women through awareness, education, and action. Together we create a world of respect and equality.",
  },
  {
    // image:
    //   "https://media.istockphoto.com/id/1459585618/vector/womens-history-month-card-poster-template-background-vector-eps-10.jpg?s=170667a&w=0&k=20&c=EsqJh5xATV5WhRZrViPM1A81uLnJWKfr0gS0QbaVOqg=",
    image:
      "https://wallpapers.com/images/hd/single-woman-silhouette-on-a-sunset-yqavukbo1salom91.jpg",
    title: "Leadership & Career",
    description:
      "Creating opportunities for girls worldwide through education and mentorship.",
  },
  {
    image:
      "https://images.hindustantimes.com/img/2024/08/06/1600x900/executive-gc436a4b67_1920_1651728276281_1722932869524.jpg",
    // image:
    //   "https://www.orissapost.com/wp-content/uploads/2019/01/Women-empowerment.jpg",
    title: "Global Voices",
    description:
      "Empowering women to lead, innovate, and inspire the next generation.",
  },
];
  const initiatives = [
    {
      title: "Education for Every Girl",
      description:
        "Providing access to education and scholarships for underprivileged girls.",
    //   icon: Book,
      color: "from-pink-500 to-rose-400",
      image:
        "https://www.hindustantimes.com/ht-img/img/2023/12/11/550x309/IMG_0422_1702289673040_1702289679191.jpeg",
    },
    // {
    //   title: "Health & Wellness",
    //   description:
    //     "Raising awareness on menstrual hygiene, mental health, and nutrition.",
    //   icon: Heart,
    //   color: "from-fuchsia-500 to-pink-400",
    //   image:
    //     "https://img.freepik.com/premium-vector/women-s-health-iconlogo-illustration-vector_643279-164.jpg?w=2000",
    // },
    {
      title: "Leadership & Career",
      description:
        "Mentorship and career programs helping women become leaders in every field.",
    //   icon: Star,
      color: "from-violet-500 to-indigo-400",
      image:
        "https://www.corporatecomplianceinsights.com/wp-content/uploads/2020/03/professionals.jpg",
    },
    {
      title: "Global Voices",
      description:
        "Connecting women worldwide to share, learn, and support each other.",
    //   icon: Globe,
      color: "from-rose-500 to-purple-400",
      image:
        "https://img.freepik.com/premium-photo/woman-megaphone-voice-freedom-speech-assertive-courageous-outspoken-female-standing_590464-260540.jpg?w=2000",
    },
  ];

const Home = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);
const storiesImage =
        "https://images.inc.com/uploaded_files/image/1920x1080/getty_615524918_407969.jpg";
    
    const { ref, inView } = useInView({
      triggerOnce: true,
      threshold: 0.3, // 30% visible
    });
    const stats = [
      { icon: Users, value: 8705, label: "Donations", filled: true },
      { icon: Heart, value: 380, label: "Campaigns", filled: false },
      { icon: Award, value: 9450, label: "Funds Raised", filled: false },
      { icon: Calendar, value: 707, label: "Volunteers", filled: true },
    ];
     useEffect(() => {
       AOS.init({
         duration: 1000, // Animation duration (ms)
         once: true, // Animation happens only once per element
         easing: "ease-in-out",
         offset: 120, // Trigger point from bottom
       });
     }, []);

  
  
  
  
   const [index, setIndex] = useState(0);

const respectSlides = [
  {
    title: "Respect Every Woman",
    text: "Every woman deserves dignity, equality, and freedom — not because of her role, but because of her worth. Respect is the foundation of humanity.",
    bg: "https://respectwomen.co.in/wp-content/uploads/2014/02/respect-women.jpg",
  },
  {
    title: "Strength in Her Voice",
    text: "When women speak, the world listens. Every word, every story carries power — the power to inspire, to lead, and to change hearts.",
    bg: "http://www.voicedream.com/wp-content/uploads/voices.jpg",
  },
  {
    title: "Empower, Don’t Judge",
    text: "Respect begins when we replace judgment with understanding. Empower women to dream freely, to grow boldly, and to shine unapologetically.",
    bg: "https://static.vecteezy.com/system/resources/previews/048/836/846/non_2x/silhouette-back-pose-of-businesswoman-wearing-cape-and-rise-two-fist-up-standing-on-cliff-concept-of-woman-power-business-success-leadership-target-goal-achieve-winner-free-photo.jpg",
  },
  {
    title: "Together We Rise",
    text: "A world that respects women is a world that flourishes. When we lift each other up, we rise together — stronger, wiser, and unstoppable.",
    bg: "https://img.freepik.com/premium-photo/group-diverse-women-raising-their-hands-together_53876-147469.jpg?w=2000",
  },
];

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
      offset: 120,
    });

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % respectSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [respectSlides.length]);



  return (
    <>
      <Navigation />

      {/* HERO SECTION */}
      <section className="position-relative vh-100 overflow-hidden">
        <div className="carousel slide h-100" data-bs-ride="carousel">
          <div className="carousel-inner h-100">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`carousel-item h-100 ${
                  index === current ? "active" : ""
                }`}
                style={{
                  backgroundImage: `url(${slide.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {/* Dark Overlay */}
                <div
                  className="position-absolute top-0 start-0 w-100 h-100"
                  // style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                  style={{
                    background:
                      "linear-gradient(to bottom right, rgba(123,40,181,0.7), rgba(40,0,90,0.7))",
                  }}
                ></div>

                {/* Slide Content - Left Side */}
                <div
                  className="position-absolute top-50 start-0 translate-middle-y text-white px-4 px-md-5"
                  style={{ maxWidth: "50%" }}
                >
                  {/* Image + Title side by side */}
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <img
                      src="https://mentalhealth.uark.edu/files/2021/05/Ribbon-Suicide-Prevention.png"
                      alt="Icon"
                      className="img-fluid"
                      style={{
                        width: "80px",
                        height: "80px",
                        objectFit: "cover",
                      }}
                    />
                    {/* <h3
                      className="slide-title display-4 fw-bold mb-0"
                      data-aos="zoom-in"
                    >
                      {slide.title}
                    </h3> */}
                    <h3
                      className="slide-title display-4 fw-bold mb-0 hero-title"
                      data-aos="zoom-in"
                    >
                      {slide.title}
                    </h3>
                  </div>

                  {/* <p className="slide-desc fs-4" data-aos="zoom-in">
                    {slide.description}
                  </p> */}
                  <p className="slide-desc fs-4 hero-desc" data-aos="zoom-in">
                    {slide.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* INDICATORS */}
          <div className="carousel-indicators mb-5">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                className={index === current ? "active" : ""}
                aria-current={index === current ? "true" : "false"}
                aria-label={`Slide ${index + 1}`}
                onClick={() => setCurrent(index)}
              ></button>
            ))}
          </div>
        </div>

        {/* CATEGORY ICONS (LEFT SIDE, slightly above bottom) */}
        <div
          className="position-absolute start-0 d-flex gap-5 align-items-center py-4 px-5 bg-dark bg-opacity-50 rounded-pill shadow-lg"
          style={{ bottom: "100px", left: "40px" }}
        >
          <div className="text-white text-center" data-aos="zoom-in">
            <BookOpen size={48} color="#E2B4FF" />
            <div className="small mt-1">Education & Awareness</div>
          </div>
          <div className="text-white text-center" data-aos="zoom-in">
            <Users size={48} color="#E2B4FF" />
            <div className="small mt-1">Leadership & Mentorship</div>
          </div>
          <div className="text-white text-center" data-aos="zoom-in">
            <Heart size={48} color="#E2B4FF" />
            <div className="small mt-1">Health & Wellbeing</div>
          </div>
        </div>

        {/* THUMBNAILS */}
        {/* THUMBNAILS */}
        <div className="position-absolute bottom-0 end-0 p-4 bg-dark bg-opacity-50 rounded-4 d-flex gap-3 mr-5">
          {slides.map((slide, index) => (
            <div
              key={index}
              onClick={() => setCurrent(index)}
              className={`border border-3 rounded overflow-hidden ${
                current === index
                  ? "border-primary shadow-lg scale-125"
                  : "border-transparent opacity-75"
              }`}
              style={{
                width: "200px", // increased from 150px
                height: "130px", // increased from 100px
                cursor: "pointer",
                transition: "all 0.5s",
              }}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-100 h-100 object-fit-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        className="py-5"
        style={{
          background: "linear-gradient(to bottom right, #F4E8F9, white)",
        }}
      >
        <div className="container">
          <div className="row align-items-center g-4">
            {/* Left Image */}
            {/* Left Image */}
            <div className="col-md-6">
              <img
                src="https://media.assettype.com/healthday-en%2F2024-09-03%2Fl1j3vfq8%2F457605360.jpeg?w=1200&ar=40%3A21&auto=format%2Ccompress&ogImage=true&mode=crop&enlarge=true&overlay=false&overlay_position=bottom&overlay_width=100"
                alt="Group of Women"
                className="img-fluid rounded-2xl shadow w-100"
                style={{ height: "25rem", objectFit: "cover" }} // increased from 17rem to 25rem
                data-aos="zoom-in"
              />
            </div>

            {/* Right Content */}
            <div className="col-md-6">
              <h2
                className="fw-bold mb-4"
                style={{ color: "#7B28B5", fontSize: "2.5rem" }}
                data-aos="fade-left"
              >
                Building Awareness & Equality
              </h2>
              <p
                className="text-muted mb-4"
                style={{ textAlign: "justify", fontSize: "1.125rem" }}
                data-aos="fade-left"
              >
                Our mission is to spread awareness, create educational
                opportunities, and foster confidence among women everywhere.
                Through impactful workshops, leadership training, and social
                initiatives, we aim to bridge the gap between gender bias and
                equal opportunity.
              </p>

              {/* Icons Section */}
              <div className="row g-3 mb-4">
                <div
                  className="col-6 d-flex align-items-center"
                  data-aos="zoom-in"
                >
                  <div
                    className="bg-light-purple p-3 rounded-circle me-2"
                    style={{ backgroundColor: "rgba(123,40,181,0.1)" }}
                  >
                    <BookOpen
                      className="text-purple"
                      style={{
                        color: "#7B28B5",
                        width: "1.5rem",
                        height: "1.5rem",
                      }}
                    />
                  </div>
                  <span className="fw-medium text-secondary">
                    Education Access
                  </span>
                </div>

                <div
                  className="col-6 d-flex align-items-center"
                  data-aos="zoom-in"
                >
                  <div
                    className="bg-light-purple p-3 rounded-circle me-2"
                    style={{ backgroundColor: "rgba(123,40,181,0.1)" }}
                  >
                    <Users
                      className="text-purple"
                      style={{
                        color: "#7B28B5",
                        width: "1.5rem",
                        height: "1.5rem",
                      }}
                    />
                  </div>
                  <span className="fw-medium text-secondary">
                    Community Support
                  </span>
                </div>

                <div
                  className="col-6 d-flex align-items-center"
                  data-aos="zoom-in"
                >
                  <div
                    className="bg-light-purple p-3 rounded-circle me-2"
                    style={{ backgroundColor: "rgba(123,40,181,0.1)" }}
                  >
                    <Award
                      className="text-purple"
                      style={{
                        color: "#7B28B5",
                        width: "1.5rem",
                        height: "1.5rem",
                      }}
                    />
                  </div>
                  <span className="fw-medium text-secondary">
                    Women Leadership
                  </span>
                </div>

                <div
                  className="col-6 d-flex align-items-center"
                  data-aos="zoom-in"
                >
                  <div
                    className="bg-light-purple p-3 rounded-circle me-2"
                    style={{ backgroundColor: "rgba(123,40,181,0.1)" }}
                  >
                    <Heart
                      className="text-purple"
                      style={{
                        color: "#7B28B5",
                        width: "1.5rem",
                        height: "1.5rem",
                      }}
                    />
                  </div>
                  <span className="fw-medium text-secondary">
                    Empowerment & Equality
                  </span>
                </div>
              </div>

              {/* Button */}
              <Link to="/about">
                <button
                  className="btn"
                  style={{ backgroundColor: "#7B28B5", color: "#fff" }}
                  data-aos="zoom-in"
                >
                  Discover More
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        className="respect-section position-relative overflow-hidden"
        style={{
          background:
            "url('https://i.pinimg.com/originals/2c/b5/de/2cb5debc01126e5d608808482f65374b.jpg')",
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px 0",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      >
        {/* Floating Left Side Animations */}
        <img
          src="https://pngimg.com/uploads/birds/birds_PNG108.png"
          alt="Bird"
          className="floating-balloon"
        />
        <img
          src="https://pngimg.com/uploads/birds/birds_PNG108.png"
          alt="Cloud"
          className="floating-cloud cloud-1"
        />
        <img
          src="https://www.pngmart.com/files/3/Birds-PNG-Image.png"
          alt="Cloud"
          className="floating-cloud cloud-2"
        />

        <div className="container">
          <div className="row align-items-center justify-content-center">
            {/* LEFT SIDE CONTENT (with BG Image Card) */}
            <div className="col-lg-6 text-center" data-aos="fade-up">
              <div
                className="respect-card shadow-lg p-5 rounded-4 position-relative overflow-hidden"
                data-aos="zoom-in"
                style={{
                  backgroundImage:
                    "url('https://img.freepik.com/free-photo/feminism-concept-with-strong-women_23-2150179572.jpg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  minHeight: "350px",
                  color: "#fff",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  position: "relative",
                }}
              >
                <div
                  className="overlay position-absolute top-0 start-0 w-100 h-100"
                  style={{
                    background: "rgba(123, 40, 181, 0.45)",
                    zIndex: 1,
                  }}
                ></div>

                <div style={{ position: "relative", zIndex: 2 }}>
                  <h2
                    className="fw-bold text-uppercase mb-3"
                    style={{
                      color: "#fff",
                      letterSpacing: "1px",
                      textShadow: "0 2px 5px rgba(0,0,0,0.3)",
                    }}
                  >
                    # Respect Women
                  </h2>
                  <p
                    style={{
                      color: "#f9f9f9",
                      fontSize: "1.1rem",
                      lineHeight: "1.7",
                      maxWidth: "420px",
                      margin: "0 auto",
                    }}
                  >
                    Every woman deserves to be valued, celebrated, and treated
                    with dignity. Respect is not just a word — it’s an action, a
                    mindset, and a culture. Together, let’s build a world where
                    every voice is heard, every dream is supported, and every
                    woman shines with pride and confidence.
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE SLIDER (with BG Image per slide) */}
            <div className="col-lg-6 mt-5 mt-lg-0 position-relative">
              <div
                key={index}
                className="slide-card shadow-lg border-0 rounded-4 p-4 position-relative overflow-hidden"
                data-aos="fade-left"
                style={{
                  backgroundImage: `linear-gradient(rgba(19, 17, 19, 0.5), rgba(62, 60, 63, 0.5)), url(${respectSlides[index].bg})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  color: "#fff",
                  maxWidth: "500px",
                  margin: "0 auto",
                  minHeight: "500px",
                  border: "none",
                  transition: "all 0.6s ease",
                }}
              >
                <div style={{ position: "relative", zIndex: 2, top: "180px" }}>
                  <h3
                    className="fw-bold mb-3"
                    style={{ fontSize: "1.5rem", color: "#fff" }}
                  >
                    {respectSlides[index].title}
                  </h3>
                  <p
                    style={{
                      color: "#f1f1f1",
                      fontSize: "1.2rem",
                      lineHeight: "1.7",
                      transition: "opacity 0.6s ease",
                    }}
                  >
                    {respectSlides[index].text}
                  </p>
                  <button className="cta-btn mt-3">Know More</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Animations CSS */}
        <style>{`
    @keyframes floatUp {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-25px); }
    }

    @keyframes cloudMove {
      0% { transform: translateX(0); opacity: 0.9; }
      100% { transform: translateX(120%); opacity: 0.9; }
    }

    .floating-balloon {
      position: absolute;
      bottom: 5%;
      left: 5%;
      width: 150px;
      animation: floatUp 6s ease-in-out infinite;
    }

    .floating-cloud {
      position: absolute;
      top: 10%;
      opacity: 0.9;
      animation: cloudMove 45s linear infinite;
    }

    .cloud-1 {
      left: -150px;
    width: 350px; /* Increased from 220px */
      animation-delay: 0s;
    }

    .cloud-2 {
      left: -300px;
      top: 30%;
    width: 400px; /* Increased from 260px */
      animation-delay: 15s;
    }

    .cta-btn {
      background-color: #fff;
      color: #7B28B5;
      border: none;
      padding: 12px 30px;
      font-size: 1.1rem;
      border-radius: 30px;
      transition: all 0.3s ease;
    }

    .cta-btn:hover {
      background-color: #f5e1ff;
      transform: scale(1.05);
    }
  `}</style>
      </section>

      <section className="py-5" style={{ backgroundColor: "#fff" }}>
        <div className="text-center mb-5">
          <h4
            className=" fw-semibold text-uppercase"
            style={{ color: "#7B28B5", letterSpacing: "1px" }}
            data-aos="fade-up"
            data-aos-duration="3000"
          >
            Our Mission
          </h4>
          <div className="position-relative d-inline-block mt-1 mb-2">
            <div
              className="position-absolute start-50 translate-middle-x"
              style={{
                bottom: "-4px",
                width: "6rem",
                height: "3px",
                backgroundColor: "#F59E0B",
                borderRadius: "2px",
              }}
            ></div>
          </div>
          <h2
            className="fw-bold mt-3"
            style={{ fontSize: "2.5rem", color: "#111" }}
            data-aos="fade-up"
            data-aos-duration="3000"
          >
            Respect Women. Empower the Future.
          </h2>
          <p
            className="text-muted mt-3 mx-auto"
            style={{ maxWidth: "42rem", fontSize: "1.125rem" }}
            data-aos="fade-up"
            data-aos-duration="3000"
          >
            Empowering women through awareness, education, and action. Together
            we create a world of respect and equality.
          </p>
        </div>

        <div className="container">
          <div className="row g-4">
            {/* Left Cards */}
            <div className="col-md-8">
              <div
                className="mb-4 card border shadow-sm hover-shadow"
                data-aos="fade-right"
              >
                <div className="row g-0">
                  <div className="col-md-6">
                    <img
                      src="https://familyvaluesatwork.org/wp-content/uploads/2023/06/equal-pay-equal-work-1020x530.jpg"
                      alt="Empowered Women"
                      className="img-fluid rounded-start"
                      style={{ height: "16rem", objectFit: "cover" }}
                    />
                  </div>
                  <div
                    className="col-md-6 d-flex flex-column justify-content-center p-4 bg-white card-body transition"
                    style={{ borderRadius: ".5rem" }}
                  >
                    <h3
                      className="fw-semibold mb-2"
                      style={{ fontSize: "1.5rem" }}
                    >
                      Creating Equal Opportunities
                    </h3>
                    <div className="d-flex flex-wrap mb-3 text-muted small">
                      <span className="me-3 d-flex align-items-center">
                        <MapPin
                          className="me-1"
                          style={{
                            width: "1rem",
                            height: "1rem",
                            color: "#1E7C6D",
                          }}
                        />
                        Global Outreach
                      </span>
                      <span className="d-flex align-items-center">
                        <Clock
                          className="me-1"
                          style={{
                            width: "1rem",
                            height: "1rem",
                            color: "#1E7C6D",
                          }}
                        />
                        Ongoing Support
                      </span>
                    </div>
                    <p
                      className="text-muted mb-0"
                      style={{ lineHeight: "1.5" }}
                    >
                      We work to provide women with equal access to education,
                      safety, and leadership opportunities across communities.
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="mb-4 card border shadow-sm hover-shadow"
                data-aos="fade-right"
              >
                <div className="row g-0">
                  <div className="col-md-6">
                    <img
                      src="https://img.freepik.com/premium-photo/women-promoting-breast-cancer-awareness_53876-57029.jpg"
                      alt="Women Empowerment Workshop"
                      className="img-fluid rounded-start"
                      style={{ height: "16rem", objectFit: "cover" }}
                    />
                  </div>
                  <div
                    className="col-md-6 d-flex flex-column justify-content-center p-4 bg-white card-body transition"
                    style={{ borderRadius: ".5rem" }}
                  >
                    <h3
                      className="fw-semibold mb-2"
                      style={{ fontSize: "1.5rem" }}
                    >
                      Promoting Awareness
                    </h3>
                    <div className="d-flex flex-wrap mb-3 text-muted small">
                      <span className="me-3 d-flex align-items-center">
                        <MapPin
                          className="me-1"
                          style={{
                            width: "1rem",
                            height: "1rem",
                            color: "#1E7C6D",
                          }}
                        />
                        Local Communities
                      </span>
                      <span className="d-flex align-items-center">
                        <Clock
                          className="me-1"
                          style={{
                            width: "1rem",
                            height: "1rem",
                            color: "#1E7C6D",
                          }}
                        />
                        Monthly Programs
                      </span>
                    </div>
                    <p
                      className="text-muted mb-0"
                      style={{ lineHeight: "1.5" }}
                    >
                      Awareness drives change — our outreach programs aim to
                      spark conversations and inspire social transformation.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Newsletter */}
            <div
              className="col-md-4 card border shadow-sm p-4 d-flex flex-column justify-content-center"
              data-aos="fade-left"
            >
              <h3 className="fw-bold text-center mb-2">Join the Movement</h3>
              <p className="text-muted text-center mb-3">
                Sign up to stay updated on new initiatives, workshops, and
                success stories.
              </p>
              <form className="d-grid gap-3">
                <input
                  type="text"
                  placeholder="Name"
                  className="form-control"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="form-control"
                />
                <button
                  type="submit"
                  className="btn"
                  style={{ backgroundColor: "#7B28B5", color: "#fff" }}
                >
                  Subscribe Now
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section
        className="position-relative py-5"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        {/* Overlay */}
        <div
          className="position-absolute w-100 h-100"
          style={{ backgroundColor: "rgba(0,0,0,0.5)", top: 0, left: 0 }}
        ></div>

        <div className="container position-relative text-center text-white">
          <p
            className="text-uppercase fw-semibold mb-3"
            style={{ color: "#C9A8FF", letterSpacing: "0.1em" }}
            data-aos="zoom-in"
          >
            Our Core Initiatives
          </p>
          <h2 className="fw-bold mb-4" data-aos="zoom-in">
            We work across multiple fronts to create real impact — from
            education to health, from mentorship to advocacy.
          </h2>

          <div
            className="row justify-content-center g-4"
            data-aos="fade-up"
            data-aos-duration="3000"
          >
            {initiatives.map((item, index) => (
              <div
                key={index}
                className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch"
              >
                <div className="card text-dark shadow-lg border-0 overflow-hidden w-100 h-100">
                  <img
                    src={item.image}
                    className="card-img-top"
                    alt={item.title}
                    style={{
                      height: "22rem",
                      objectFit: "cover",
                      transition: "transform 0.7s ease-in-out",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.transform = "scale(1.05)")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.transform = "scale(1)")
                    }
                  />
                  <div className="card-body ">
                    <h5
                      className="card-title text-start "
                      style={{ color: "#7B28B5" }}
                    >
                      {item.title || "Mental Health Condition"}
                    </h5>
                    <p className="card-text text-start text-muted">
                      {item.description ||
                        "Tristique diam ne rhoncus tortor ut viverra porttitor posuere tristique"}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-5"
        style={{
          background: "linear-gradient(135deg, #F5E3FA 0%, #EAD6F5 100%)",
        }}
      >
        <div className="container">
          <div className="row align-items-center g-4">
            {/* Text Column */}
            <div className="col-md-6" data-aos="fade-right">
              <h2
                className="fw-bold mb-4"
                style={{ color: "#7B28B5", fontSize: "2.5rem" }}
              >
                Inspiring Stories from Real Women
              </h2>
              <p
                className="text-muted mb-4"
                style={{ textAlign: "justify", fontSize: "1.125rem" }}
              >
                Every woman has a story — of strength, courage, and resilience.
                From overcoming social barriers to achieving personal and
                professional success, these stories highlight the power of
                determination and unity. Discover the journeys of women who
                turned challenges into opportunities, inspired others through
                leadership, and continue to make a difference in their
                communities. Each story is a reminder that change begins with
                confidence, compassion, and the courage to rise above.
              </p>
              <Link to="/stories">
                <button
                  className="btn text-white"
                  style={{ backgroundColor: "#7B28B5" }}
                  data-aos="zoom-in"
                >
                  Read Stories
                </button>
              </Link>
            </div>

            {/* Image Column */}
            <div className="col-md-6" data-aos="zoom-in">
              <img
                src={storiesImage}
                alt="Inspiring stories"
                className="img-fluid rounded-3 shadow"
                style={{ objectFit: "cover", width: "100%" }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-white">
        <div className="container text-center">
          <h2
            className="fw-bold mb-4"
            style={{ color: "#7B28B5", fontSize: "2.5rem" }}
            data-aos="zoom-in"
          >
            Empowerment in Action
          </h2>
          <p
            className="text-muted mb-5 mx-auto"
            style={{ maxWidth: "600px", fontSize: "1.125rem" }}
            data-aos="zoom-in"
          >
            Moments that capture strength, unity, and transformation —
            celebrating every woman’s journey toward a brighter tomorrow.
          </p>

          {/* Gallery Grid */}
          <div className="row g-4">
            {/* Card 1 */}
            <div className="col-sm-6 col-lg-4" data-aos="fade-up">
              <div
                className="position-relative overflow-hidden rounded-3 shadow-lg"
                style={{ height: "18rem", cursor: "pointer" }}
              >
                <div
                  className="position-absolute w-100 h-100"
                  style={{
                    background:
                      "linear-gradient(135deg, #C94FC5 0%, #7B28B5 100%)",
                    transition: "transform 0.7s",
                  }}
                ></div>
                <img
                  src="https://static.vecteezy.com/system/resources/previews/018/969/936/original/woman-graduate-college-happy-graduate-student-with-diploma-wearing-a-robe-and-a-square-academic-cap-flat-illustration-on-white-background-vector.jpg"
                  alt="Education & Awareness"
                  className="position-absolute top-0 start-0 w-100 h-100"
                  style={{
                    objectFit: "cover",
                    opacity: 0.7,
                    transition: "opacity 0.5s",
                  }}
                />
                <div className="position-relative d-flex justify-content-center align-items-center h-100 text-white fw-semibold fs-5">
                  Education & Awareness
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div
              className="col-sm-6 col-lg-4"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div
                className="position-relative overflow-hidden rounded-3 shadow-lg"
                style={{ height: "18rem", cursor: "pointer" }}
              >
                <div
                  className="position-absolute w-100 h-100"
                  style={{
                    background:
                      "linear-gradient(135deg, #C94FC5 0%, #7B28B5 100%)",
                    transition: "transform 0.7s",
                  }}
                ></div>
                <img
                  src="https://www.kindpng.com/picc/m/154-1542561_women-empowerment-leadership-hd-png-download.png"
                  alt="Leadership & Mentorship"
                  className="position-absolute top-0 start-0 w-100 h-100"
                  style={{
                    objectFit: "cover",
                    opacity: 0.7,
                    transition: "opacity 0.5s",
                  }}
                />
                <div className="position-relative d-flex justify-content-center align-items-center h-100 text-white fw-semibold fs-5">
                  Leadership & Mentorship
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div
              className="col-sm-6 col-lg-4"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div
                className="position-relative overflow-hidden rounded-3 shadow-lg"
                style={{ height: "18rem", cursor: "pointer" }}
              >
                <div
                  className="position-absolute w-100 h-100"
                  style={{
                    background:
                      "linear-gradient(135deg, #C94FC5 0%, #7B28B5 100%)",
                    transition: "transform 0.7s",
                  }}
                ></div>
                <img
                  src="https://plus.unsplash.com/premium_photo-1733342422588-c2fc9e279836?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Community Upliftment"
                  className="position-absolute top-0 start-0 w-100 h-100"
                  style={{
                    objectFit: "cover",
                    opacity: 0.7,
                    transition: "opacity 0.5s",
                  }}
                />
                <div className="position-relative d-flex justify-content-center align-items-center h-100 text-white fw-semibold fs-5">
                  Community Upliftment
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div
              className="col-sm-6 col-lg-4"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div
                className="position-relative overflow-hidden rounded-3 shadow-lg"
                style={{ height: "18rem", cursor: "pointer" }}
              >
                <div
                  className="position-absolute w-100 h-100"
                  style={{
                    background:
                      "linear-gradient(135deg, #C94FC5 0%, #7B28B5 100%)",
                    transition: "transform 0.7s",
                  }}
                ></div>
                <img
                  src="https://hsqetraining.co.uk/wp-content/uploads/2024/08/Skill-and-Development-2024.png"
                  alt="Skill Development"
                  className="position-absolute top-0 start-0 w-100 h-100"
                  style={{
                    objectFit: "cover",
                    opacity: 0.7,
                    transition: "opacity 0.5s",
                  }}
                />
                <div className="position-relative d-flex justify-content-center align-items-center h-100 text-white fw-semibold fs-5">
                  Skill Development
                </div>
              </div>
            </div>

            {/* Card 5 */}
            <div
              className="col-sm-6 col-lg-4"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <div
                className="position-relative overflow-hidden rounded-3 shadow-lg"
                style={{ height: "18rem", cursor: "pointer" }}
              >
                <div
                  className="position-absolute w-100 h-100"
                  style={{
                    background:
                      "linear-gradient(135deg, #C94FC5 0%, #7B28B5 100%)",
                    transition: "transform 0.7s",
                  }}
                ></div>
                <img
                  src="https://www.nationalhealthexecutive.com/sites/nhe/files/styles/banner_medium/public/2022-07/iStock-860615036.jpg?itok=C3XvIP0O"
                  alt="Health & Wellbeing"
                  className="position-absolute top-0 start-0 w-100 h-100"
                  style={{
                    objectFit: "cover",
                    opacity: 0.7,
                    transition: "opacity 0.5s",
                  }}
                />
                <div className="position-relative d-flex justify-content-center align-items-center h-100 text-white fw-semibold fs-5">
                  Health & Wellbeing
                </div>
              </div>
            </div>

            {/* Card 6 */}
            <div
              className="col-sm-6 col-lg-4"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <div
                className="position-relative overflow-hidden rounded-3 shadow-lg"
                style={{ height: "18rem", cursor: "pointer" }}
              >
                <div
                  className="position-absolute w-100 h-100"
                  style={{
                    background:
                      "linear-gradient(135deg, #C94FC5 0%, #7B28B5 100%)",
                    transition: "transform 0.7s",
                  }}
                ></div>
                <img
                  src="https://img.freepik.com/photos-premium/concept-collaboration-internationale-personnes-differents-pays-travaillant-ensemble-dans-monde-entier_853812-4010.jpg"
                  alt="Global Collaboration"
                  className="position-absolute top-0 start-0 w-100 h-100"
                  style={{
                    objectFit: "cover",
                    opacity: 0.7,
                    transition: "opacity 0.5s",
                  }}
                />
                <div className="position-relative d-flex justify-content-center align-items-center h-100 text-white fw-semibold fs-5">
                  Global Collaboration
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5" style={{ backgroundColor: "#F9F4FF" }}>
        <div className="container text-center">
          <h2
            className="fw-bold mb-4"
            style={{ color: "#7B28B5", fontSize: "2.5rem" }}
            data-aos="zoom-in"
          >
            Get Involved & Make a Difference
          </h2>
          <p
            className="text-muted mb-5 mx-auto"
            style={{ maxWidth: "700px", fontSize: "1.125rem" }}
            data-aos="zoom-in"
          >
            Whether you want to volunteer, mentor, or spread awareness — every
            effort counts. Be part of a growing community that stands for
            equality, empowerment, and hope.
          </p>

          {/* Three involvement options */}
          <div className="row g-4">
            {/* Volunteer */}
            <div className="col-md-4" data-aos="zoom-in">
              <div className="card h-100 shadow border-0 rounded-4 p-3">
                {/* Colorful "Volunteer" text with hands image */}

                <img
                  src="https://your-content.s3.eu-west-2.amazonaws.com/wp-content/uploads/2020/11/11135358/iStock-490453735-volunteer.jpg"
                  className="card-img-top rounded-3 mb-3"
                  alt="Volunteer"
                  style={{ height: "15rem", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title" style={{ color: "#7B28B5" }}>
                    Volunteer With Us
                  </h5>
                  <p className="card-text text-muted flex-grow-1">
                    Join hands in organizing events, workshops, and outreach
                    campaigns that inspire change.
                  </p>
                  <button
                    className="btn text-white "
                    style={{ backgroundColor: "#7B28B5" }}
                  >
                    Sign Up
                  </button>
                </div>
              </div>
            </div>

            {/* Mentor */}
            <div className="col-md-4" data-aos="zoom-in">
              <div className="card h-100 shadow border-0 rounded-4 p-3">
                {/* Colorful "Mentor" style heading (simplified for example) */}
                <h3
                  style={{
                    color: "#7B28B5",
                    fontWeight: "bold",
                    marginBottom: "1rem",
                  }}
                ></h3>

                <img
                  src="https://www.aconsciousrethink.com/wp-content/uploads/2015/07/helping-hand.jpg"
                  className="card-img-top rounded-3 mb-3"
                  alt="Mentorship"
                  style={{ height: "12rem", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title" style={{ color: "#7B28B5" }}>
                    Become a Mentor
                  </h5>
                  <p className="card-text text-muted flex-grow-1">
                    Share your experience and guide women in leadership,
                    entrepreneurship, and education.
                  </p>
                  <button
                    className="btn text-white"
                    style={{ backgroundColor: "#7B28B5" }}
                  >
                    Learn More
                  </button>
                </div>
              </div>
            </div>

            {/* Spread Awareness */}
            <div className="col-md-4" data-aos="zoom-in">
              <div className="card h-100 shadow border-0 rounded-4 p-3">
                {/* Colorful "Spread Awareness" style heading (simplified) */}

                <img
                  src="https://wiredimpact.com/wp-content/uploads/2020/08/spreading-awareness-online-813x543.jpg"
                  className="card-img-top rounded-3 mb-3"
                  alt="Awareness"
                  style={{ height: "12rem", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title" style={{ color: "#7B28B5" }}>
                    Spread Awareness
                  </h5>
                  <p className="card-text text-muted flex-grow-1">
                    Use your voice to share women’s stories, support campaigns,
                    and drive positive change.
                  </p>
                  <button
                    className="btn text-white"
                    style={{ backgroundColor: "#7B28B5" }}
                  >
                    Share Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        className="position-relative py-5"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/originals/fd/37/be/fd37be63c91e085e36fa5ec44319459a.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "600px",
        }}
        ref={ref}
      >
        {/* Overlay */}
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{ backgroundColor: "rgba(0,0,0,0.6)", zIndex: 1 }}
        ></div>

        {/* Content */}
        <div
          className="container position-relative text-white mt-5"
          style={{ zIndex: 2 }}
        >
          <div className="row align-items-center gy-5">
            {/* Left side */}
            <div className="col-md-6" data-aos="fade-right">
              <h3 className="fw-semibold mb-3" style={{ color: "#7B28B5" }}>
                Empowerment
              </h3>
              <h2
                className="display-5 fw-bold mb-4"
                style={{ lineHeight: 1.2 }}
              >
                Respect Women. <br /> Empower the Future.
              </h2>
              <p className="text-light" style={{ maxWidth: "420px" }}>
                Empowering women through awareness, education, and collective
                action. Together, we build a future rooted in respect, equality,
                and opportunity for every woman and girl across the world.
              </p>
              <button
                type="button"
                className="btn btn-light fw-semibold rounded-pill px-4 py-2 mt-4"
                style={{
                  color: "#7B28B5",
                  transition: "all 0.3s ease",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = "#7B28B5";
                  e.currentTarget.style.color = "white";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = "white";
                  e.currentTarget.style.color = "#7B28B5";
                }}
              >
                Learn More
              </button>
            </div>

            {/* Right side (Stats) */}
            <div className="col-md-6" data-aos="fade-left" data-aos-delay="200">
              <div
                className="d-grid gap-3 stats-grid"
                style={{ gridTemplateColumns: "repeat(2, 1fr)" }}
              >
                {stats.map((stat, i) => (
                  <div
                    key={i}
                    className={`p-4 rounded-3 text-center ${
                      stat.filled
                        ? "text-white shadow"
                        : "bg-transparent border border-white-50 text-white"
                    }`}
                    style={{
                      backgroundColor: stat.filled ? "#7B28B5" : "transparent",
                      transition: "all 0.5s ease",
                    }}
                    data-aos="zoom-in"
                    data-aos-delay={i * 150}
                  >
                    {/* Icon */}
                    <div
                      className="mb-3"
                      style={{
                        color: stat.filled ? "white" : "#7B28B5",
                        fontSize: "2rem",
                      }}
                    >
                      {React.createElement(stat.icon, { size: "2rem" })}
                    </div>

                    <div className="display-6 fw-bold mb-1">
                      {inView ? stat.value.toLocaleString() : "0"}
                    </div>
                    <div className="text-uppercase fw-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Responsive fixes */}
        <style>{`
    @media (max-width: 991px) {
      section {
        height: auto !important;
        padding-top: 4rem;
        padding-bottom: 4rem;
      }
      .stats-grid {
        grid-template-columns: 1fr !important;
        gap: 1.25rem;
        margin-top: 2rem;
      }
      .display-5 {
        font-size: 1.9rem !important;
      }
      .container {
        text-align: center !important;
      }
      .container p {
        margin-left: auto;
        margin-right: auto;
      }
      .btn {
        margin-left: auto;
        margin-right: auto;
      }
    }
  `}</style>
      </section>

      {/*  */}
      <section className="py-5" style={{ backgroundColor: "#f7f7fa" }}>
        <div className="container px-4">
          <h2
            className="text-center fw-bold mb-3"
            style={{ color: "#7B28B5", fontSize: "2.5rem" }}
          >
            Workshops & Programs
          </h2>
          <p
            className="text-center text-muted mx-auto mb-5"
            style={{ maxWidth: "700px", fontSize: "1.125rem" }}
          >
            Empowering women with practical skills, leadership training, and
            confidence through interactive, inspiring sessions.
          </p>

          <div className="row gy-4">
            {[
              {
                title: "Leadership Training",
                text: "Hands-on leadership and decision-making workshops that build confidence and inspire future changemakers.",
                img: "https://images.hindustantimes.com/img/2024/08/06/1600x900/executive-gc436a4b67_1920_1651728276281_1722932869524.jpg",
              },
              {
                title: "Self-Defense Sessions",
                text: "Learn real-world self-defense techniques to stay safe and confident — empowering both body and mind.",
                img: "https://www.ajperri.com/media/uujh0nib/cancer-fight.jpeg?rmode=max&width=500",
              },
              {
                title: "Career Guidance",
                text: "Personalized mentorship and advice for women ready to step boldly into leadership and career growth.",
                img: "https://media.istockphoto.com/photos/personal-development-career-growth-and-motivation-picture-id667434682?k=20&m=667434682&s=612x612&w=0&h=YSr7Vwty2lhyJzDFE87du2m-f-0dYNTNO4l8gq5JPn8=",
              },
              {
                title: "Entrepreneurship Program",
                text: "A platform to help aspiring women entrepreneurs start and grow their businesses through mentorship and networking.",
                img: "https://adigitalboom.com/wp-content/uploads/2021/06/fastercapital.jpg",
              },
            ].map((card, i) => (
              <div className="col-md-6 d-flex" key={i} data-aos="zoom-in">
                <div className="card-custom d-flex flex-column flex-md-row bg-white rounded-4 shadow card-hover overflow-hidden w-100">
                  <div className="image-col">
                    <img
                      src={card.img}
                      alt={card.title}
                      className="img-fluid"
                    />
                  </div>
                  <div className="content-col p-4 d-flex flex-column justify-content-between">
                    <div>
                      <h4
                        className="fw-semibold mb-2"
                        style={{ color: "#7B28B5" }}
                      >
                        {card.title}
                      </h4>
                      <p className="text-muted mb-4">{card.text}</p>
                    </div>
                    <a
                      href="#"
                      className="btn-gradient px-4 py-2 fw-semibold text-white rounded-pill shadow-sm align-self-start align-self-md-start align-self-lg-start"
                    >
                      Find Out More <span className="ms-1">✦</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Custom CSS */}
        <style>{`
    .card-custom {
      height: 100%;
      min-height: 340px;
      transition: all 0.4s ease;
    }

    .image-col {
      flex: 0 0 55%;
      position: relative;
      min-height: 250px;
    }

    .image-col img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .content-col {
      flex: 0 0 45%;
    }

    .card-hover:hover {
      transform: translateY(-6px);
      box-shadow: 0 1rem 2rem rgba(0, 0, 0, 0.15);
    }

    .btn-gradient {
      background: linear-gradient(90deg, #7B28B5, #b14bf4);
      border: none;
      transition: all 0.3s ease;
    }
    .btn-gradient:hover {
      background: linear-gradient(90deg, #b14bf4, #7B28B5);
      box-shadow: 0 0.75rem 1.5rem rgba(0, 0, 0, 0.15);
      transform: translateY(-2px);
    }

    /* ✅ Responsive Fixes */
    @media (max-width: 991px) {
      .card-custom {
        flex-direction: column !important;
        text-align: center;
        height: auto !important; /* let it expand for content */
      }
      .image-col {
        flex: 0 0 auto !important;
        width: 100%;
        min-height: 250px;
      }
      .image-col img {
        width: 100%;
        height: 250px !important;
        object-fit: cover !important;
      }
      .content-col {
        flex: 0 0 auto !important;
        padding: 1.5rem !important;
      }
      .btn-gradient {
        align-self: center !important;
      }
    }

    @media (max-width: 576px) {
      .image-col img {
        height: 200px !important;
      }
    }
  `}</style>
      </section>

      <section
        className="py-5"
        style={{ background: "linear-gradient(to right, #F9F4FF, #EFE6FB)" }}
      >
        <div className="container text-center px-4">
          <h2
            className="fw-bold mb-4"
            style={{ color: "#7B28B5", fontSize: "2.5rem" }}
            data-aos="zoom-in"
          >
            Voices of Change
          </h2>

          <p
            className="text-muted mx-auto mb-5"
            style={{ maxWidth: "700px", fontSize: "1.125rem" }}
            data-aos="zoom-in"
          >
            Every voice matters. These are the inspiring words of women who have
            broken barriers, challenged norms, and continue to inspire change.
          </p>

          <div className="row g-4">
            {/* Voice 1 */}
            <div className="col-md-4" data-aos="fade-up">
              <div className="bg-white p-4 p-md-5 rounded-4 shadow-lg h-100 transition-all hover-lift">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDAY1uHY5MMwPcGDaOCMPZ9Zg5W2DFBx3ymhwdzrMu00YwnJLuYu1QN4H5U1Q6IyyvrQE&usqp=CAU"
                  alt="Voice 1"
                  className="rounded-circle mx-auto mb-4 border border-4 border-light-subtle"
                  style={{
                    width: "6rem",
                    height: "6rem",
                    objectFit: "cover",
                    borderColor: "#7B28B5",
                  }}
                />
                <p
                  className="fst-italic text-muted mb-4"
                  style={{ fontSize: "1rem" }}
                >
                  “Empowerment is not a gift; it’s a right. Every woman deserves
                  the freedom to make her own choices.”
                </p>
                <h5 className="fw-semibold mb-1" style={{ color: "#7B28B5" }}>
                  name
                </h5>
                <p
                  className="text-secondary mb-0"
                  style={{ fontSize: "0.9rem" }}
                >
                  Social Activist
                </p>
              </div>
            </div>

            {/* Voice 2 */}
            <div className="col-md-4" data-aos="fade-up" data-aos-delay="200">
              <div className="bg-white p-4 p-md-5 rounded-4 shadow-lg h-100 transition-all hover-lift">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDAY1uHY5MMwPcGDaOCMPZ9Zg5W2DFBx3ymhwdzrMu00YwnJLuYu1QN4H5U1Q6IyyvrQE&usqp=CAU"
                  alt="Voice 2"
                  className="rounded-circle mx-auto mb-4 border border-4"
                  style={{
                    width: "6rem",
                    height: "6rem",
                    objectFit: "cover",
                    borderColor: "#7B28B5",
                  }}
                />
                <p
                  className="fst-italic text-muted mb-4"
                  style={{ fontSize: "1rem" }}
                >
                  “When women support each other, incredible things happen.”
                </p>
                <h5 className="fw-semibold mb-1" style={{ color: "#7B28B5" }}>
                  name
                </h5>
                <p
                  className="text-secondary mb-0"
                  style={{ fontSize: "0.9rem" }}
                >
                  Entrepreneur
                </p>
              </div>
            </div>

            {/* Voice 3 */}
            <div className="col-md-4" data-aos="fade-up" data-aos-delay="400">
              <div className="bg-white p-4 p-md-5 rounded-4 shadow-lg h-100 transition-all hover-lift">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDAY1uHY5MMwPcGDaOCMPZ9Zg5W2DFBx3ymhwdzrMu00YwnJLuYu1QN4H5U1Q6IyyvrQE&usqp=CAU"
                  alt="Voice 3"
                  className="rounded-circle mx-auto mb-4 border border-4"
                  style={{
                    width: "6rem",
                    height: "6rem",
                    objectFit: "cover",
                    borderColor: "#7B28B5",
                  }}
                />
                <p
                  className="fst-italic text-muted mb-4"
                  style={{ fontSize: "1rem" }}
                >
                  “Change begins with awareness. Respect turns that awareness
                  into action.”
                </p>
                <h5 className="fw-semibold mb-1" style={{ color: "#7B28B5" }}>
                  name
                </h5>
                <p
                  className="text-secondary mb-0"
                  style={{ fontSize: "0.9rem" }}
                >
                  Teacher & Mentor
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Custom CSS */}
        <style>{`
    .hover-lift {
      transition: all 0.3s ease;
    }
    .hover-lift:hover {
      transform: translateY(-8px);
    }

    @media (max-width: 768px) {
      .rounded-4 {
        border-radius: 1rem !important;
      }
      h2 {
        font-size: 2rem !important;
      }
    }
  `}</style>
      </section>

      <section
        className="py-5 text-center text-white"
        style={{
          background: "linear-gradient(to right, #7B28B5, #5A0FC8)",
        }}
      >
        <div className="container px-4">
          <h2
            className="fw-bold mb-4"
            style={{ fontSize: "2.5rem" }}
            data-aos="zoom-in"
          >
            Together, We Rise.
          </h2>

          <p
            className="mx-auto mb-4"
            style={{
              color: "#EAD6F5",
              fontSize: "1.125rem",
              maxWidth: "700px",
            }}
            data-aos="zoom-in"
          >
            Join our community of changemakers, advocates, and dreamers. Your
            voice matters — let’s build a future of respect and equality.
          </p>

          <a href="/contact" data-aos="zoom-in">
            <button
              type="button"
              className="btn btn-light fw-semibold px-5 py-2 d-inline-flex align-items-center justify-content-center"
              style={{
                color: "#7B28B5",
                backgroundColor: "white",
                fontSize: "1.125rem",
                transition: "all 0.3s ease",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = "#F4E8F9";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = "white";
              }}
            >
              Join the Movement
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="currentColor"
                className="bi bi-arrow-right ms-2"
                viewBox="0 0 16 16"
              >
                <path
                  fillRule="evenodd"
                  d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.498.498 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"
                />
              </svg>
            </button>
          </a>
        </div>

        {/* Optional Custom CSS */}
        <style>{`
    @media (max-width: 768px) {
      h2 {
        font-size: 2rem !important;
      }
      p {
        font-size: 1rem !important;
      }
    }
  `}</style>
      </section>

      <section className="py-5" style={{ backgroundColor: "#F9F4FF" }}>
        <div className="container px-4">
          <div className="row align-items-center g-5">
            {/* Left side image */}
            <div className="col-md-6" data-aos="fade-right">
              <img
                src={logo}
                alt="Empower Women"
                className="img-fluid rounded-3 shadow"
                style={{
                  height: "550px",
                  objectFit: "contain",
                  objectPosition: "center",
                  width: "100%",
                }}
              />
            </div>

            {/* Right side form */}
            <div
              className="col-md-6 bg-white p-4 p-md-5 rounded-5 shadow"
              data-aos="fade-left"
            >
              <h2
                className="fw-bold mb-3"
                style={{ color: "#7B28B5", fontSize: "1.875rem" }}
              >
                Get Involved & Make a Difference
              </h2>
              <p className="text-secondary mb-4">
                Join the movement — fill out the form below to volunteer,
                mentor, or participate in our awareness programs.
              </p>

              <form className="row g-3">
                <div className="col-12">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Full Name"
                    style={{
                      borderColor: "#ccc",
                      borderRadius: "0.5rem",
                      padding: "0.75rem 1rem",
                    }}
                  />
                </div>

                <div className="col-12">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Email Address"
                    style={{
                      borderColor: "#ccc",
                      borderRadius: "0.5rem",
                      padding: "0.75rem 1rem",
                    }}
                  />
                </div>

                <div className="col-12">
                  <select
                    className="form-select"
                    defaultValue=""
                    style={{
                      borderColor: "#ccc",
                      borderRadius: "0.5rem",
                      padding: "0.75rem 1rem",
                    }}
                  >
                    <option value="" disabled>
                      Select Area of Interest
                    </option>
                    <option value="volunteer">Volunteer</option>
                    <option value="mentor">Mentor</option>
                    <option value="awareness">Awareness Campaign</option>
                  </select>
                </div>

                <div className="col-12">
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Your Message (optional)"
                    style={{
                      borderColor: "#ccc",
                      borderRadius: "0.5rem",
                      padding: "0.75rem 1rem",
                    }}
                  ></textarea>
                </div>

                <div className="col-12">
                  <button
                    type="submit"
                    className="btn w-100 text-white fw-semibold"
                    style={{
                      backgroundColor: "#7B28B5",
                      padding: "0.75rem 1rem",
                      borderRadius: "0.5rem",
                      transition: "all 0.3s ease",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.backgroundColor = "#5A0FC8")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.backgroundColor = "#7B28B5")
                    }
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Home;
