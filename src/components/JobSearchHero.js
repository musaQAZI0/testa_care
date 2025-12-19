const JobSearchHero = () => {
  return (
    <div
      className="hero relative bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1600&q=80')",
        height: '400px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-10"></div>
      <div className="relative z-10 text-center px-8">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-white mb-0">
          Testa Care Careers
        </h1>
      </div>
    </div>
  );
};

export default JobSearchHero;
