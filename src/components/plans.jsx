import {
  FaHeart,
  FaUsers,
  FaHome,
  FaCar,
  FaSuitcase
} from "react-icons/fa";

// 🟢 Corrected from .jpeg to .jpg to match your assets folder filenames
import health from "../assets/health.jpg"; 
import life from "../assets/life.jpg";
import property from "../assets/property.jpg";
import car from "../assets/car.jpg";
import travel from "../assets/travel.jpg";

const planData = [
  {
    title: "Health Insurance",
    text: "Quality healthcare for you and your family.",
    icon: <FaHeart />,
    image: health
  },
  {
    title: "Life Insurance",
    text: "Financial security for your family's future.",
    icon: <FaUsers />,
    image: life
  },
  {
    title: "Property Insurance",
    text: "Protect your home and valuables.",
    icon: <FaHome />,
    image: property
  },
  {
    title: "Car Insurance",
    text: "Comprehensive coverage for your vehicle.",
    icon: <FaCar />,
    image: car
  },
  {
    title: "Other Insurance",
    text: "Travel, accident and critical illness coverage.",
    icon: <FaSuitcase />,
    image: travel
  }
];

function Plans() {
  return (
    <section id="plans" className="plans">
      <h2>Our Insurance plans</h2>
      <p>Comprehensive protection for every aspect of your life.</p>

      <div className="plans-grid">
        {planData.map((plan, index) => (
          <div className="plan-card" key={index}>
            <div className="plan-card-img-wrap">
              <img src={plan.image} alt={plan.title} />
            </div>
            <div className="plan-icon">{plan.icon}</div>
            <h3>{plan.title}</h3>
            <p>{plan.text}</p>
            <button>Learn More →</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Plans;