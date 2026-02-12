const MedicalCard = ({ hospital }) => {
  return (
    <div className="medical-card">
      <div className="card-left">
        <div className="hospital-icon">🏥</div>
      </div>

      <div className="card-middle">
        <h3>{hospital["Hospital Name"]}</h3>
        <p>
          {hospital.City}, {hospital.State}
        </p>
        <p>{hospital["Address"]}</p>
        <p>ZIP: {hospital["ZIP Code"]}</p>
        <p>⭐ {hospital["Overall Rating"]}</p>
      </div>

      <div className="card-right">
        <button className="primary-btn">
          Book FREE Center Visit
        </button>
      </div>
    </div>
  );
};

export default MedicalCard;
