import "./PatientCaring.css";
import patientImage from "../../assets/patient_caring.png";

const PatientCaring = () => {
  return (
    <section className="section patientCaring">
      <div className="container pc-inner">
        
        <div className="pc-left">
          <img src={patientImage} alt="patient caring" />
        </div>

        <div className="pc-right">
          <h2>HELPING PATIENTS FROM AROUND THE GLOBE!!</h2>

          <h1>
            Patient <span>Caring</span>
          </h1>

          <p>
            Our goal is to deliver quality of care in a courteous,
            respectful, and compassionate manner. We hope you will allow
            us to care for you and strive to be the first and best choice
            for healthcare.
          </p>

          <ul className="pc-list">
            <li>Stay Updated About Your Health</li>
            <li>Check Your Results Online</li>
            <li>Manage Your Appointments</li>
          </ul>

        </div>

      </div>
    </section>
  );
};

export default PatientCaring;
