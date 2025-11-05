import React from "react";

function RespectHero({ title, subtitle, bgImage }) {
  return (
    <section
      className="position-relative d-flex align-items-center justify-content-center text-center text-white"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "70vh",
        marginTop: "90px",
      }}
    >
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background:
            "linear-gradient(to bottom right, rgba(123,40,181,0.7), rgba(40,0,90,0.7))",
        }}
      ></div>

      <div className="position-relative container" data-aos="zoom-in">
        <h1
          className="display-4 fw-bold mb-3"
          style={{ color: "#fff", textShadow: "0 4px 10px rgba(0,0,0,0.4)" }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className="lead mx-auto"
            style={{ maxWidth: "800px", color: "#f3e5f5" }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

export default RespectHero;
