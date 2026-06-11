import {
  FaClipboardList,
  FaShieldAlt,
  FaCheckCircle
} from "react-icons/fa";

function CTA({ onOpenQuote }) {
  return (
    <section className="cta">
      <div className="cta-left">
        <h2>Get a Quote in Minutes</h2>

        <p>
          It's fast, easy, and completely free.
        </p>

        <div className="steps">
          <div>
            <FaClipboardList />
            Tell us your needs
          </div>

          <div>
            <FaShieldAlt />
            Get personalized coverage
          </div>

          <div>
            <FaCheckCircle />
            You're protected
          </div>
        </div>

        <button className="gold-btn" onClick={onOpenQuote}>
          Get a Free Quote
        </button>

        <span className="phone">
          1800-123-4567
        </span>
      </div>
    </section>
  );
}

export default CTA;