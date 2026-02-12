import "./Specialisation.css";
import SpecialisationCard from "./SpecialisationCard";

import hospital from "../../assets/specialistion_Drugstore.png";
import doctor from "../../assets/Doctor.png";
import lab from "../../assets/X-Ray.png";
import ambulance from "../../assets/Ambulance.png";

const Specialisation = () => {

  const data = [
    { image: hospital, title: "Hospital" },
    { image: doctor, title: "Doctor" },
    { image: lab, title: "Laboratory" },
    { image: ambulance, title: "Ambulance" },
  ];

  return (
    <section className="section specialisation">
      <div className="container">
        <h2>Find by Specialisation</h2>

        <div className="sp-grid">
          {data.map((item, index) => (
            <SpecialisationCard
              key={index}
              image={item.image}
              title={item.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specialisation;
