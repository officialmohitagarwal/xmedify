import { useState } from "react";
import Hero from "../components/Hero/Hero";
import Offers from "../components/Offers/Offers";
import Specialisation from "../components/Specialisation/Specialisation";
import MedicalSpecialist from "../components/MedicalSpecialist/MedicalSpecialist";
import PatientCaring from "../components/PatientCaring/PatientCaring";
import BlogSection from "../components/BlogSection/BlogSection";
import OurFamilies from "../components/OurFamilies/OurFamilies";
import MedicalCard from "../components/MedicalCard/MedicalCard";

const Home = () => {
  const [hospitals, setHospitals] = useState([]);
  const [selectedCity, setSelectedCity] = useState("");

  const handleSearch = async (state, city) => {
    if (!state || !city) return;

    try {
      const res = await fetch(
        `https://meddata-backend.onrender.com/data?state=${state}&city=${city}`
      );

      const data = await res.json();
      setHospitals(data);
      setSelectedCity(city);

    } catch {
      alert("Failed to fetch data");
    }
  };

  return (
    <>
      <Hero onSearch={handleSearch} />

      {hospitals.length > 0 && (
        <section className="section">
          <div className="container">
            <h2>
              {hospitals.length} Medical Centers Available in {selectedCity}
            </h2>

            {hospitals.map((hospital, index) => (
              <MedicalCard key={index} hospital={hospital} />
            ))}
          </div>
        </section>
      )}

      <Offers />
      <Specialisation />
      <MedicalSpecialist />
      <PatientCaring />
      <BlogSection />
      <OurFamilies />
    </>
  );
};

export default Home;