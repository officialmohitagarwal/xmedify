import { useEffect, useState } from "react";

const HeroSearchBox = ({ onSearch }) => {
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [showStates, setShowStates] = useState(false);
  const [showCities, setShowCities] = useState(false);

  // Fetch states
  useEffect(() => {
    fetch("https://meddata-backend.onrender.com/states")
      .then((res) => res.json())
      .then((data) => setStates(data))
      .catch(() => alert("Failed to fetch states"));
  }, []);

  // Fetch cities
  useEffect(() => {
    if (!selectedState) return;

    fetch(`https://meddata-backend.onrender.com/cities/${selectedState}`)
      .then((res) => res.json())
      .then((data) => setCities(data))
      .catch(() => alert("Failed to fetch cities"));
  }, [selectedState]);

  return (
    <div className="hero-search-wrapper">
      <div className="container">
        <div className="search-box">

          {/* STATE DROPDOWN */}
          <div id="state" onClick={() => setShowStates(!showStates)}>
            <p>{selectedState || "Select State"}</p>

            {showStates && (
              <ul>
                {states.map((state) => (
                  <li
                    key={state}
                    onClick={() => {
                      setSelectedState(state);
                      setShowStates(false);
                    }}
                  >
                    {state}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* CITY DROPDOWN */}
          <div id="city" onClick={() => setShowCities(!showCities)}>
            <p>{selectedCity || "Select City"}</p>

            {showCities && (
              <ul>
                {cities.map((city) => (
                  <li
                    key={city}
                    onClick={() => {
                      setSelectedCity(city);
                      setShowCities(false);
                    }}
                  >
                    {city}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            id="searchBtn"
            onClick={() => onSearch(selectedState, selectedCity)}
          >
            Search
          </button>

        </div>
      </div>
    </div>
  );
};

export default HeroSearchBox;
