import { useState } from "react";
import HeroSearchBox from "../components/Hero/HeroSearchBox";
import MedicalCard from "../components/MedicalCard/MedicalCard";

const FindCentersPage = () => {
  const [stateName, setStateName] = useState("");
  const [cityName, setCityName] = useState("");
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!stateName || !cityName) {
      alert("Please enter both State and City");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `https://meddata-backend.onrender.com/data?state=${stateName}&city=${cityName}`,
        { cache: "no-store" }
      );

      const data = await response.json();

      console.log("Fetched Data:", data);

      setHospitals(data);

    } catch (error) {
      console.error(error);
      alert("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <HeroSearchBox
        stateName={stateName}
        cityName={cityName}
        setStateName={setStateName}
        setCityName={setCityName}
        onSearch={handleSearch}
      />

      <div className="container results-section">
        {loading && <h3>Loading hospitals...</h3>}

        {!loading && hospitals.length > 0 && (
          <>
            <h2>
              {hospitals.length} medical centers available in {stateName}
            </h2>

            {hospitals.map((hospital, index) => (
              <MedicalCard key={index} hospital={hospital} />
            ))}
          </>
        )}

        {!loading && hospitals.length === 0 && (
          <p>No results yet</p>
        )}
      </div>
    </>
  );
};

export default FindCentersPage;
