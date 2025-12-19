const TipSection = ({ title, children, isAlt }) => {
  return (
    <section className={`py-16 px-8 ${isAlt ? '' : 'bg-white'}`} style={{ backgroundColor: isAlt ? '#faf8f5' : '#fff' }}>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-light mb-8" style={{ color: '#2c5f7c' }}>
          {title}
        </h2>
        <div className="text-base leading-relaxed" style={{ color: '#2c5f7c' }}>
          {children}
        </div>
      </div>
    </section>
  );
};

export default TipSection;
