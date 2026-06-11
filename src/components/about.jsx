import React from "react";
import CountUp from "react-countup";
import aboutImg from "../assets/about-team.png";



function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">

        {/* Left Image */}
        <div className="about-image">
          <img src={aboutImg} alt="About Trust Care Pro" />

          <div className="award-card">
            <div className="award-icon">🏆</div>

            <div>
              <p>Industry Award</p>
              <h4>Best Insurance 2024</h4>
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="about-content">
          <h2>
            Why Thousands <span>Trust Care Pro</span>
          </h2>

          <p>
            Trust Care Pro is India's premier insurance company,
            dedicated to providing comprehensive protection for
            individuals, families, and businesses since 2009.
            We combine financial strength with personalized
            service to deliver insurance solutions that truly matter.
          </p>

          <p>
            Our team of certified insurance experts works tirelessly
            to ensure every policy is tailored to your unique needs.
            From seamless claim processing to proactive risk
            management, we stand beside you every step of the way.
          </p>

          <div className="stats-grid">

            <div className="stat-card">
              <h3>
                <CountUp
                  end={50000}
                  duration={3}
                  separator=","
                />
                +
              </h3>

              <p>Satisfied Customers</p>
            </div>

            <div className="stat-card">
              <h3>
                <CountUp
                  end={98}
                  duration={3}
                />
                %
              </h3>

              <p>Claim Success Rate</p>
            </div>

            <div className="stat-card">
              <h3>24/7</h3>
              <p>Customer Support</p>
            </div>

            <div className="stat-card">
              <h3>
                <CountUp
                  end={15}
                  duration={3}
                />
                +
              </h3>

              <p>Years Experience</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default About;