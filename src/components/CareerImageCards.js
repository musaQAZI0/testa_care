import { Link } from 'react-router-dom';

const CareerImageCards = () => {
  return (
    <section className="bg-[#faf8f5] py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/our-benefits"
          className="relative block h-96 bg-cover bg-center overflow-hidden rounded-2xl shadow-lg group"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1508948956644-00107aabcbb8?w=800&q=80')" }}
        >
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition duration-300"></div>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
            <h3 className="text-3xl md:text-4xl font-light tracking-wide">Our Benefits</h3>
            <p className="mt-4 text-lg opacity-90 max-w-md text-center px-6">
              Discover the perks, rewards, and support packages available to every colleague at Testa Care.
            </p>
          </div>
        </Link>
      </div>
    </section>
  );
};

export default CareerImageCards;
