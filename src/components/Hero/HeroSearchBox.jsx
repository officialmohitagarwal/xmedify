import { useEffect, useState } from "react";

const HeroSearchBox = ({ onSearch }) => {
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [showStates, setShowStates] = useState(false);
  const [showCities, setShowCities] = useState(false);

  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);
  const [loadingSearch, setLoadingSearch] = useState(false);

  useEffect(() => {
    setLoadingStates(true);

    fetch("https://meddata-backend.onrender.com/states")
      .then((res) => res.json())
      .then((data) => {
        setStates(data);
        setLoadingStates(false);
      });
  }, []);

  useEffect(() => {
    if (!selectedState) return;

    setLoadingCities(true);

    fetch(`https://meddata-backend.onrender.com/cities/${selectedState}`)
      .then((res) => res.json())
      .then((data) => {
        setCities(data);
        setLoadingCities(false);
      });
  }, [selectedState]);

  return (
    <div className="hero-search-wrapper">
      <div className="container">
        <div className="search-card">

          <div className="dropdown-group">

            {/* STATE */}
            <div className="dropdown">
              <p onClick={() => setShowStates(!showStates)}>
                {selectedState || "Select State"}
              </p>

              {showStates && (
                <ul className="dropdown-list">
                  {loadingStates ? (
                    <li className="loading-item">
                      <div className="spinner"></div>
                    </li>
                  ) : (
                    states.map((state) => (
                      <li
                        key={state}
                        onClick={() => {
                          setSelectedState(state);
                          setSelectedCity("");
                          setShowStates(false);
                        }}
                      >
                        {state}
                      </li>
                    ))
                  )}
                </ul>
              )}
            </div>

            {/* CITY */}
            <div className="dropdown">
              <p onClick={() => setShowCities(!showCities)}>
                {selectedCity || "Select City"}
              </p>

              {showCities && (
                <ul className="dropdown-list">
                  {loadingCities ? (
                    <li className="loading-item">
                      <div className="spinner"></div>
                    </li>
                  ) : (
                    cities.map((city) => (
                      <li
                        key={city}
                        onClick={() => {
                          setSelectedCity(city);
                          setShowCities(false);
                        }}
                      >
                        {city}
                      </li>
                    ))
                  )}
                </ul>
              )}
            </div>

            {/* SEARCH */}
            <button
              className="search-btn"
              disabled={!selectedState || !selectedCity || loadingSearch}
              onClick={async () => {
                setLoadingSearch(true);
                await onSearch(selectedState, selectedCity);
                setLoadingSearch(false);
              }}
            >
              {loadingSearch ? (
                <>
                  <div className="spinner"></div>
                  Searching...
                </>
              ) : (
                "Search"
              )}
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default HeroSearchBox;
// import { useEffect, useState } from "react";

// const HeroSearchBox = ({ onSearch }) => {
//   const [states, setStates] = useState([]);
//   const [cities, setCities] = useState([]);
//   const [selectedState, setSelectedState] = useState("");
//   const [selectedCity, setSelectedCity] = useState("");
//   const [showStates, setShowStates] = useState(false);
//   const [showCities, setShowCities] = useState(false);

//   useEffect(() => {
//     fetch("https://meddata-backend.onrender.com/states")
//       .then((res) => res.json())
//       .then((data) => setStates(data));
//   }, []);

//   useEffect(() => {
//     if (!selectedState) return;

//     fetch(`https://meddata-backend.onrender.com/cities/${selectedState}`)
//       .then((res) => res.json())
//       .then((data) => setCities(data));
//   }, [selectedState]);

//   return (
//     <div className="hero-search-wrapper">
//       <div className="container">
//         <div className="search-card">

//           <div className="dropdown-group">
//             <div id="state" className="dropdown">
//               <p onClick={() => setShowStates(!showStates)}>
//                 {selectedState || "Select State"}
//               </p>

//               {showStates && (
//                 <ul className="dropdown-list">
//                   {states.map((state) => (
//                     <li
//                       key={state}
//                       onClick={() => {
//                         setSelectedState(state);
//                         setShowStates(false);
//                       }}
//                     >
//                       {state}
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>

//             <div id="city" className="dropdown">
//               <p onClick={() => setShowCities(!showCities)}>
//                 {selectedCity || "Select City"}
//               </p>

//               {showCities && (
//                 <ul className="dropdown-list">
//                   {cities.map((city) => (
//                     <li
//                       key={city}
//                       onClick={() => {
//                         setSelectedCity(city);
//                         setShowCities(false);
//                       }}
//                     >
//                       {city}
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>

//             <button
//               id="searchBtn"
//               className="search-btn"
//               onClick={() => onSearch(selectedState, selectedCity)}
//             >
//               Search
//             </button>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default HeroSearchBox;