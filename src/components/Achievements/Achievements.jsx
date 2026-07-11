import "./Achievements.css";
import {
  FaMedal,
  FaTrophy,
  FaUniversity,
} from "react-icons/fa";

const achievements = [
  {
    icon: <FaMedal />,
    title: "Tamil Nadu State Championship",
    subtitle: "Runner-up",
    description:
      "Runner-up in the Tamil Nadu State Senior Badminton Championship (2017), demonstrating discipline, consistency, and competitive performance.",
  },

  {
    icon: <FaTrophy />,
    title: "National Representation",
    subtitle: "SGFI U-19",
    description:
      "Represented Tamil Nadu in the School Games Federation of India (SGFI) Under-19 National Badminton Tournament in 2014 and 2017.",
  },

  {
    icon: <FaUniversity />,
    title: "Anna University",
    subtitle: "South Zone Tournament",
    description:
      "Represented St. Joseph's College of Engineering in the Anna University South Zone Badminton Tournament in 2019 and 2022.",
  },
];

function Achievements() {
  return (
    <section className="achievements" id="achievements">
      <p className="section-subtitle">Achievements</p>

      <h2>Beyond Development</h2>

      <div className="achievement-grid">
        {achievements.map((item, index) => (
          <div className="achievement-card" key={index}>
            <div className="achievement-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <span>{item.subtitle}</span>

            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Achievements;