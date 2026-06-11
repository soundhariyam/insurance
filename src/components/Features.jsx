import {
  FaShieldAlt,
  FaHeadset,
  FaFileSignature,
  FaTags
} from "react-icons/fa";

const items = [
  {
    icon: <FaShieldAlt />,
    title: "Trusted Protection",
    text: "Reliable coverage from a company you can trust."
  },
  {
    icon: <FaHeadset />,
    title: "24/7 Support",
    text: "We're here for you anytime."
  },
  {
    icon: <FaFileSignature />,
    title: "Easy Claims",
    text: "Hassle-free claim process."
  },
  {
    icon: <FaTags />,
    title: "Affordable Plans",
    text: "Flexible plans that fit your budget."
  }
];

function Features() {
  return (
   <section id="features" className="features">
      {items.map((item, i) => (
        <div className="feature" key={i}>
          <div className="feature-icon">
            {item.icon}
          </div>

          <div>
            <h4>{item.title}</h4>
            <p>{item.text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Features;