const SpecialistCard = ({ image, name, field }) => {
  return (
    <div className="specialist-card">
      <div className="card-image-wrapper">
        <img src={image} alt={name} />
      </div>

      <h3>{name}</h3>
      <p>{field}</p>
    </div>
  );
};

export default SpecialistCard;
