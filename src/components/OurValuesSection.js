import { Link } from 'react-router-dom';

const OurValuesSection = () => {
  return (
    <Link
      to="/our-values"
      className="relative bg-cover bg-center block"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1600&q=80')",
        height: '500px',
      }}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="bg-white px-20 py-5 border-2" style={{ borderColor: '#2c5f7c' }}>
          <h2 className="text-3xl md:text-4xl font-light text-center" style={{ color: '#2c5f7c' }}>
            Our Values
          </h2>
        </div>
      </div>
    </Link>
  );
};

export default OurValuesSection;
