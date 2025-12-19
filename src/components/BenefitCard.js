const BenefitCard = ({ icon, title }) => {
  return (
    <div className="text-center">
      <div className="flex justify-center mb-6">
        <div
          className="rounded-full flex items-center justify-center"
          style={{
            backgroundColor: '#EA8B3C',
            width: '280px',
            height: '280px'
          }}
        >
          {icon}
        </div>
      </div>
      <div className="flex items-center justify-center" style={{ minHeight: '70px' }}>
        <h3 className="text-xl md:text-2xl font-normal" style={{ color: '#000' }}>
          {title}
        </h3>
      </div>
    </div>
  );
};

export default BenefitCard;
