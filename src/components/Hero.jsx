import { FaPlayCircle } from "react-icons/fa";

import "../App.css";
function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1>
          Insurance for a
          <span> Secure Today </span>
          & Better Tomorrow
        </h1>

        <p>
          Protect what matters most with our trusted
          insurance plans for you and your loved ones.
        </p>

        <div className="hero-buttons">
          <button className="gold-btn">
            Explore Plans
          </button>

          <button className="play-btn">
            <FaPlayCircle />
            How It Works
          </button>
        </div>
      </div>

      <div className="hero-image">
       
      </div>
    </section>
  );
}

export default Hero;