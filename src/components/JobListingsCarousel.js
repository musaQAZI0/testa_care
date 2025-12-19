import { useState } from 'react';

const JobListingsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const jobs = [
    {
      title: 'Deputy Manager',
      location: 'Stoke-on-Trent',
      salary: '£37,512 - £40,287',
      type: 'DOE Full-time | Includes shifts & sleep-ins Solo EBD Home',
      details: 'Location: Stoke on Trent'
    },
    {
      title: 'Senior Residential Support Worker',
      location: 'Nantwich',
      salary: '£33,780 - £35,481a year',
      type: 'Full-time | Includes evenings, weekends...',
      details: 'Location: Nantwich Pay: £33,780 - £35,481a year (depending on number of sleep in\'s) Type:'
    },
    {
      title: 'Residential Support Worker',
      location: 'Nantwich',
      salary: '£29,752 – £34,331',
      type: 'Full-time | Shifts incl. evenings,...',
      details: 'Location: Crewe/Nantwich Area Salary: £29,752 – £34,331 (DOE + sleep-ins + qualifications) Job Type:'
    },
    {
      title: 'Residential Support Worker',
      location: 'Market Drayton',
      salary: '£29,752 – £34,331',
      type: 'Full-time | Shifts incl. evenings,...',
      details: 'Location: Market Drayton Area Salary: £29,752 – £34,331 (DOE + sleep-ins + qualifications) Job Type:'
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === jobs.length - 3 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? jobs.length - 3 : prevIndex - 1
    );
  };

  return (
    <div className="py-16 px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="relative">
          {/* Previous Button */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 z-10 p-4 hover:opacity-70 transition-opacity"
            aria-label="Previous"
          >
            <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
            </svg>
          </button>

          {/* Job Cards Container */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 33.333}%)` }}
            >
              {jobs.map((job, index) => (
                <div
                  key={index}
                  className="w-1/3 flex-shrink-0 px-4"
                >
                  <div className="bg-gray-50 p-8 flex flex-col" style={{ minHeight: '450px' }}>
                    <h3 className="text-2xl font-semibold mb-3" style={{ color: '#1a1a1a' }}>
                      {job.title}
                    </h3>
                    <p className="text-lg mb-4" style={{ color: '#1a1a1a' }}>
                      {job.location}
                    </p>
                    <p className="text-base mb-2" style={{ color: '#1a1a1a' }}>
                      {job.details}
                    </p>
                    <p className="text-base mb-2" style={{ color: '#1a1a1a' }}>
                      Salary: {job.salary}
                    </p>
                    <p className="text-base mb-6 flex-grow" style={{ color: '#1a1a1a' }}>
                      {job.type}
                    </p>
                    <button
                      className="px-8 py-3 text-white text-base font-medium hover:opacity-90 transition-opacity mt-auto"
                      style={{ backgroundColor: '#EA8B3C' }}
                    >
                      More Detail
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 z-10 p-4 hover:opacity-70 transition-opacity"
            aria-label="Next"
          >
            <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobListingsCarousel;
