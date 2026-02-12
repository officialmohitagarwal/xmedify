import "./OurFamilies.css";
import { FaHeart, FaHospital, FaFlask, FaUserMd } from "react-icons/fa";

const OurFamilies = () => {
  const stats = [
    {
      icon: <FaHeart />,
      number: "5000+",
      label: "Happy Patients",
      color: "#2AA8FF",
      bg: "#E7F3FF",
    },
    {
      icon: <FaHospital />,
      number: "200+",
      label: "Hospitals",
      color: "#FF6B6B",
      bg: "#FFECEC",
    },
    {
      icon: <FaFlask />,
      number: "1000+",
      label: "Laboratories",
      color: "#FFB800",
      bg: "#FFF6E2",
    },
    {
      icon: <FaUserMd />,
      number: "700+",
      label: "Expert Doctors",
      color: "#2ECC71",
      bg: "#E9F9F0",
    },
  ];

  return (
    <section className="section families-section">
      <div className="container families-inner">
        
        {/* Left Side */}
        <div className="families-left">
          <p className="families-subtitle">
            CARING FOR THE HEALTH OF YOU AND YOUR FAMILY.
          </p>

          <h2 className="families-heading">Our Families</h2>

          <p className="families-text">
            We will work with you to develop individualised care plans,
            including management of chronic diseases. If we cannot assist,
            we can provide referrals or advice about the type of practitioner
            you require. We treat all enquiries sensitively and in the strictest
            confidence.
          </p>
        </div>

        {/* Right Side */}
        <div className="families-stats">
          {stats.map((item, index) => (
            <div key={index} className="stat-card">
              <div
                className="stat-icon"
                style={{ background: item.bg, color: item.color }}
              >
                {item.icon}
              </div>

              <h3>{item.number}</h3>
              <p>{item.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default OurFamilies;
