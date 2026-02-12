import { useState } from "react";
import Hero from "../components/Hero/Hero";
import Offers from "../components/Offers/Offers";
import Specialisation from "../components/Specialisation/Specialisation";
import PatientCaring from "../components/PatientCaring/PatientCaring";
import MedicalSpecialist from "../components/MedicalSpecialist/MedicalSpecialist";
import BlogSection from "../components/BlogSection/BlogSection";
import OurFamilies from "../components/OurFamilies/OurFamilies";
import MedicalCard from "../components/MedicalCard/MedicalCard";

const Home = () => {
  const [hospitals, setHospitals] = useState([]);
  const [selectedCity, setSelectedCity] = useState("");

  // 🔥 This matches Cypress expected flow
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
      {/* HERO SECTION WITH SEARCH */}
      <Hero onSearch={handleSearch} />

      {/* RESULTS SECTION */}
      <div className="container results-section" style={{ marginTop: "40px" }}>
        {hospitals.length > 0 && (
          <>
            {/* Cypress expects h1 with this exact format */}
            <h1>
              {hospitals.length} medical centers available in {selectedCity.toLowerCase()}
            </h1>

            {hospitals.map((hospital, index) => (
              <MedicalCard key={index} hospital={hospital} />
            ))}
          </>
        )}
      </div>

      {/* OTHER SECTIONS BELOW */}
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
