import { useState } from "react";
import { FaSearch } from "react-icons/fa";

const HeroSearchBox = ({ setHospitals }) => {
  const [stateName, setStateName] = useState("");
  const [cityName, setCityName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!stateName || !cityName) {
      alert("Please enter both State and City");
      return;
    }

    try {
      setLoading(true);

      console.log("Searching for:", stateName, cityName);

      const response = await fetch(
        `https://meddata-backend.onrender.com/data?state=${stateName}&city=${cityName}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }

      const data = await response.json();

      console.log("API Response:", data);

      setHospitals(data); // send data to parent

    } catch (error) {
      console.error(error);
      alert("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-box">
      <div className="search-inputs">
        <div className="input-group">
          <FaSearch />
          <input
            type="text"
            placeholder="State"
            value={stateName}
            onChange={(e) => setStateName(e.target.value)}
          />
        </div>

        <div className="input-group">
          <FaSearch />
          <input
            type="text"
            placeholder="City"
            value={cityName}
            onChange={(e) => setCityName(e.target.value)}
          />
        </div>

        <button
          className="search-btn"
          onClick={handleSearch}
          disabled={loading}
        >
          <FaSearch />
          {loading ? "Loading..." : "Search"}
        </button>
      </div>
    </div>
  );
};

export default HeroSearchBox;
