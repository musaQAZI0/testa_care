import React from 'react';

const OurHomesContent = () => {
  return (
    <div className="py-16 px-8" style={{ backgroundColor: '#e8f1f5' }}>
      <div className="max-w-6xl mx-auto">
        {/* Main Heading */}
        <h1 className="text-5xl md:text-6xl font-light mb-8" style={{ color: '#2c5f7c' }}>
          Our Homes
        </h1>

        {/* Introduction Paragraph */}
        <p className="text-xl md:text-2xl mb-6 leading-relaxed" style={{ color: '#2c5f7c' }}>
          Our homes provide a safe, nurturing environment where children and young people can be themselves and grow.
        </p>

        {/* Regular Paragraphs */}
        <p className="text-base mb-6 leading-relaxed" style={{ color: '#2c5f7c' }}>
          We support those who have experienced trauma, attachment difficulties, self-harm behaviours, or complex needs.
        </p>

        <p className="text-base mb-8 leading-relaxed" style={{ color: '#2c5f7c' }}>
          With a variety of 1–4 bed homes across the North West of England, our modern, well-furnished settings include gardens and access to local amenities, offering a homely and supportive space for every child.
        </p>

        {/* View Care Homes Button */}
        <div className="mb-8">
          <a
            href="#care-homes"
            className="inline-block px-10 py-3 rounded-full border-2 transition duration-300 hover:bg-[#EA8B3C] hover:text-white"
            style={{ borderColor: '#EA8B3C', color: '#EA8B3C' }}
          >
            View Care Homes
          </a>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <img
              src="https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=800&q=80"
              alt="Beech Grove House - Kitchen and Dining Area"
              className="w-full h-64 object-cover rounded"
            />
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80"
              alt="Mulberry House - Exterior with Garden"
              className="w-full h-64 object-cover rounded"
            />
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80"
              alt="The Brow - Bedroom"
              className="w-full h-64 object-cover rounded"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurHomesContent;
