function Hero() {
  return (
<section
  id="home"
  className="hero"
  style={{
    backgroundImage:
      "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('/hero.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
      <div className="hero-overlay">
        <div className="hero-content">
          <p className="hero-tag">
            NEW ARRIVALS 2026
          </p>

          <h1>
            Fashion That
            <br />
            Defines You
          </h1>

          

          <div className="hero-buttons">
            <a
              href="#products"
              className="btn-primary"
            >
              Shop Now
            </a>

            <a
              href="#contact"
              className="btn-secondary"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;