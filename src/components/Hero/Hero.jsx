import "./Hero.css";
import HeroSearchBox from "./HeroSearchBox";
import heroImage from "../../assets/hero_image.png";

const Hero = ({
  stateName,
  cityName,
  setStateName,
  setCityName,
  onSearch,
}) => {
  return (
    <section className="hero-section">
      <div className="container hero-inner">

        <div className="hero-left">
          <h3>Skip the travel! Find Online</h3>

          <h1>
            Medical <span>Centers</span>
          </h1>

          <p>
            Connect instantly with a 24x7 specialist or choose to
            video visit a particular doctor.
          </p>
        </div>

        <div className="hero-right">
          <img src={heroImage} alt="Doctors" />
        </div>
      </div>

      <HeroSearchBox
        stateName={stateName}
        cityName={cityName}
        setStateName={setStateName}
        setCityName={setCityName}
        onSearch={onSearch}
      />
    </section>
  );
};

export default Hero;
