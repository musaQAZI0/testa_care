import React, { useState } from 'react';

const JobSearchFilters = () => {
  const [jobType, setJobType] = useState('');
  const [jobRole, setJobRole] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    // Navigate to job search page with filters
    const params = new URLSearchParams();
    if (jobType) params.append('type', jobType);
    if (jobRole) params.append('role', jobRole);
    if (location) params.append('location', location);

    window.location.href = `/job-search?${params.toString()}`;
  };

  return (
    <div className="py-12 px-8" style={{ backgroundColor: '#fff' }}>
      <div className="max-w-6xl mx-auto">
        <form onSubmit={handleSearch}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Job Type Dropdown */}
            <div className="relative">
              <select
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-gray-300 text-gray-700 text-base appearance-none cursor-pointer focus:outline-none focus:border-orange-500"
              >
                <option value="">- Job Type -</option>
                <option value="Full Time">Full Time</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-600">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                </svg>
              </div>
            </div>

            {/* Job Role Dropdown */}
            <div className="relative">
              <select
                value={jobRole}
                onChange={(e) => setJobRole(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-gray-300 text-gray-700 text-base appearance-none cursor-pointer focus:outline-none focus:border-orange-500"
              >
                <option value="">- Job Role -</option>
                <option value="Deputy Manager">Deputy Manager</option>
                <option value="Residential Support Worker">Residential Support Worker</option>
                <option value="Senior Care Worker">Senior Care Worker</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-600">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                </svg>
              </div>
            </div>

            {/* Location Dropdown */}
            <div className="relative">
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-gray-300 text-gray-700 text-base appearance-none cursor-pointer focus:outline-none focus:border-orange-500"
              >
                <option value="">- Location -</option>
                <option value="Market Drayton">Market Drayton</option>
                <option value="Nantwich">Nantwich</option>
                <option value="Stafford">Stafford</option>
                <option value="Stoke on Trent">Stoke on Trent</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-600">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                </svg>
              </div>
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="px-6 py-3 text-white text-base font-medium hover:opacity-90 transition-opacity"
              style={{ backgroundColor: '#EA8B3C' }}
            >
              Search Jobs
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobSearchFilters;
