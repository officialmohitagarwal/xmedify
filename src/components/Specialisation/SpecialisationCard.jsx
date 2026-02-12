const SpecialisationCard = ({ image, title }) => {
  return (
    <div className="sp-card">
      <img src={image} alt={title} />
      <p>{title}</p>
    </div>
  );
};

export default SpecialisationCard;
