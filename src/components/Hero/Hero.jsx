import "./Hero.css";
import HeroSearchBox from "./HeroSearchBox";
import heroImage from "../../assets/hero_image.png";

const Hero = ({ onSearch }) => {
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
          <button className="primary-btn">Find Centers</button>
        </div>

        <div className="hero-right">
          <img src={heroImage} alt="Doctors" />
        </div>
      </div>

      {/* Floating Search Box */}
      <HeroSearchBox onSearch={onSearch} />
    </section>
  );
};

export default Hero;