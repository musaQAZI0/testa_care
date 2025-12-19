import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CandidatePortal = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');

  // Search and filter states
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All Vacancy Locations');
  const [selectedType, setSelectedType] = useState('All Vacancy Types');
  const [selectedRole, setSelectedRole] = useState('All Vacancy Roles');

  // Alert preferences states
  const [sendAlerts, setSendAlerts] = useState(true);
  const [alertKeywords, setAlertKeywords] = useState('');
  const [alertType, setAlertType] = useState([]);
  const [alertRole, setAlertRole] = useState([]);
  const [alertLocation, setAlertLocation] = useState([]);

  // Vacancies state
  const [vacancies, setVacancies] = useState([]);
  const [filteredVacancies, setFilteredVacancies] = useState([]);
  const [loadingVacancies, setLoadingVacancies] = useState(false);

  const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');

      if (!token) {
        navigate('/candidate-centre');
        return;
      }

      try {
        const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (response.ok) {
          const data = await response.json();
          setUser(data.data);
        } else {
          localStorage.removeItem('token');
          localStorage.removeItem('email');
          navigate('/candidate-centre');
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        navigate('/candidate-centre');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [navigate]);

  useEffect(() => {
    if (user) {
      fetchVacancies();
    }
  }, [user]);

  useEffect(() => {
    applyFilters();
  }, [searchKeyword, selectedLocation, selectedType, selectedRole, vacancies]);

  const fetchVacancies = async () => {
    setLoadingVacancies(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/vacancies`);
      const data = await response.json();
      if (data.success) {
        setVacancies(data.data);
        setFilteredVacancies(data.data);
      }
    } catch (error) {
      console.error('Error fetching vacancies:', error);
    } finally {
      setLoadingVacancies(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...vacancies];

    if (searchKeyword) {
      filtered = filtered.filter(v =>
        v.title.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        v.location.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        v.role.toLowerCase().includes(searchKeyword.toLowerCase())
      );
    }

    if (selectedLocation && selectedLocation !== 'All Vacancy Locations') {
      filtered = filtered.filter(v =>
        v.location.toLowerCase().includes(selectedLocation.toLowerCase())
      );
    }

    if (selectedType && selectedType !== 'All Vacancy Types') {
      filtered = filtered.filter(v => v.type === selectedType);
    }

    if (selectedRole && selectedRole !== 'All Vacancy Roles') {
      filtered = filtered.filter(v =>
        v.role.toLowerCase().includes(selectedRole.toLowerCase())
      );
    }

    setFilteredVacancies(filtered);
  };

  const handleSearch = () => {
    applyFilters();
  };

  const handleReset = () => {
    setSearchKeyword('');
    setSelectedLocation('All Vacancy Locations');
    setSelectedType('All Vacancy Types');
    setSelectedRole('All Vacancy Roles');
    setFilteredVacancies(vacancies);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    navigate('/candidate-centre');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#EA8B3C]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <img src="/assets/images/testa-care-logo.png" alt="Testa Care" className="h-12" />
          </div>
          <a href="#help" className="text-[#EA8B3C] text-sm hover:underline">
            ℹ️ Need help?
          </a>
        </div>
      </div>

      {/* Orange Navigation Bar */}
      <div className="bg-[#EA8B3C] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex space-x-8">
              <button
                onClick={() => setCurrentPage('home')}
                className={`px-4 py-4 hover:bg-[#d17a2f] transition ${currentPage === 'home' ? 'bg-[#d17a2f]' : ''}`}
              >
                🏠 HOME
              </button>
              <button
                onClick={() => setCurrentPage('alerts')}
                className={`px-4 py-4 hover:bg-[#d17a2f] transition ${currentPage === 'alerts' ? 'bg-[#d17a2f]' : ''}`}
              >
                🔔 VACANCY ALERTS
              </button>
              <button
                onClick={() => setCurrentPage('vacancies')}
                className={`px-4 py-4 hover:bg-[#d17a2f] transition ${currentPage === 'vacancies' ? 'bg-[#d17a2f]' : ''}`}
              >
                🔍 CURRENT VACANCIES
              </button>
            </div>

            {/* User Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="px-4 py-4 hover:bg-[#d17a2f] transition flex items-center gap-2"
              >
                👤 {user?.name?.toUpperCase()} ▼
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-0 w-64 bg-white shadow-lg border rounded z-50">
                  <button className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
                    Your Profile
                  </button>
                  <button className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
                    Change Your Password
                  </button>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 border-t"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* HOME PAGE */}
        {currentPage === 'home' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Hero Image */}
            <div className="lg:col-span-2">
              <img
                src="/assets/images/EE_Hero_Home.jpg"
                alt="Testa Care Home"
                className="w-full h-96 object-cover rounded shadow-lg"
              />
            </div>

            {/* About Us */}
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-2xl font-normal mb-4 text-[#EA8B3C]">About us</h2>
              <p className="text-sm text-gray-700 leading-relaxed mb-4">
                At Testa Care, we provide children with safe, nurturing environments where they feel loved, supported, and secure. Our therapeutic residential care helps young people recover from trauma and build brighter futures.
              </p>
              <p className="text-sm text-gray-700 leading-relaxed mb-4">
                We offer a range of welcoming homes and independent schools across the East and West Midlands, specialising in residential care and education for vulnerable children and young people.
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">
                With expert-led therapy tailored to individual needs, we create safe and stable environments where children can heal and thrive.
              </p>
            </div>
          </div>
        )}

        {/* VACANCY ALERTS PAGE */}
        {currentPage === 'alerts' && (
          <div>
            <h1 className="text-3xl font-normal text-[#EA8B3C] mb-8">Your Vacancy Alerts</h1>

            {/* Subscription Status */}
            <div className="bg-gray-50 border p-6 mb-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                🔔 Subscription Status!
              </h2>
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    checked={sendAlerts}
                    onChange={() => setSendAlerts(true)}
                    className="w-4 h-4"
                  />
                  <span>Send me alerts</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    checked={!sendAlerts}
                    onChange={() => setSendAlerts(false)}
                    className="w-4 h-4"
                  />
                  <span>Do not send me alerts</span>
                </label>
              </div>
            </div>

            {/* Alert Settings */}
            <div className="bg-gray-50 border p-6 mb-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                ⚙️ Your Alert Settings
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Keywords</label>
                  <input
                    type="text"
                    placeholder="Optional. Type a keyword or phrase here"
                    value={alertKeywords}
                    onChange={(e) => setAlertKeywords(e.target.value)}
                    className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Type</label>
                  <select className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]">
                    <option>All Types</option>
                    <option>Casual</option>
                    <option>Fixed Term Contract</option>
                    <option>Full Time</option>
                    <option>Part Time</option>
                    <option>Permanent</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Role</label>
                  <select className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]">
                    <option>All Roles</option>
                    <option>Assistant Accountant</option>
                    <option>Assistant Headteacher / Deputy Headteacher</option>
                    <option>Bank Residential Support Worker</option>
                    <option>Behaviour Lead</option>
                    <option>Business Manager</option>
                    <option>Caretaker</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Location</label>
                  <select className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]">
                    <option>All Locations</option>
                    <option>Barkestone</option>
                    <option>Barrowby</option>
                    <option>Bottesford</option>
                    <option>Crewe</option>
                    <option>Edgebrook</option>
                    <option>Grantham</option>
                  </select>
                </div>

                <button className="bg-[#EA8B3C] text-white px-6 py-3 rounded hover:bg-[#d17a2f] transition">
                  Save Alert Preferences
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CURRENT VACANCIES PAGE */}
        {currentPage === 'vacancies' && (
          <div>
            <h1 className="text-3xl font-normal text-[#EA8B3C] mb-8">Our Current Vacancies</h1>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Vacancy Listings */}
              <div className="lg:col-span-3 space-y-4">
                {loadingVacancies ? (
                  <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#EA8B3C] mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading vacancies...</p>
                  </div>
                ) : filteredVacancies.length > 0 ? (
                  filteredVacancies.map((vacancy) => (
                    <div key={vacancy._id} className="bg-white border p-6 hover:shadow-lg transition">
                      <h3 className="text-xl font-semibold text-[#EA8B3C] mb-2">{vacancy.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">📍 {vacancy.location}</p>
                      <p className="text-sm text-gray-700">
                        <strong>Type:</strong> {vacancy.type}<br />
                        <strong>Role:</strong> {vacancy.role}<br />
                        <strong>Closing Date:</strong> {vacancy.closingDate ? new Date(vacancy.closingDate).toLocaleDateString() : 'None'}
                      </p>
                      {vacancy.salary && (
                        <p className="text-sm text-gray-700 mt-2">
                          <strong>Salary:</strong> {vacancy.salary}
                        </p>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 bg-white border rounded">
                    <p className="text-gray-600">No vacancies found matching your search criteria.</p>
                  </div>
                )}
              </div>

              {/* Search Filters Sidebar */}
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Type a Keyword Search Here"
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
                />

                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
                >
                  <option>All Vacancy Locations</option>
                  <option>Stoke-on-Trent</option>
                  <option>Nantwich</option>
                  <option>Uttoxeter</option>
                  <option>Stafford</option>
                </select>

                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
                >
                  <option>All Vacancy Types</option>
                  <option>Full Time</option>
                  <option>Part Time</option>
                  <option>Casual</option>
                </select>

                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
                >
                  <option>All Vacancy Roles</option>
                  <option>Trainer</option>
                  <option>Support Worker</option>
                  <option>Senior Support Worker</option>
                </select>

                <button
                  onClick={handleSearch}
                  className="w-full bg-[#EA8B3C] text-white py-2 rounded hover:bg-[#d17a2f] transition"
                >
                  🔍 Search
                </button>

                <button
                  onClick={handleReset}
                  className="w-full bg-gray-200 text-gray-700 py-2 rounded hover:bg-gray-300 transition"
                >
                  🔄 Reset
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-white border-t py-4 text-center text-sm text-gray-600 mt-12">
        <p>
          Powered by{' '}
          <a
            href="https://www.azidogroup.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-orange-500 font-semibold hover:underline"
          >
            Azido Group Web Services
          </a>
          {' '}©
        </p>
        <button className="text-blue-600 hover:underline mt-1">Manage cookies</button>
      </div>
    </div>
  );
};

export default CandidatePortal;
