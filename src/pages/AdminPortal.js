import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminPortal = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [currentTab, setCurrentTab] = useState('vacancies');

  // Vacancies state
  const [vacancies, setVacancies] = useState([]);
  const [showVacancyForm, setShowVacancyForm] = useState(false);
  const [editingVacancy, setEditingVacancy] = useState(null);

  // Users state
  const [users, setUsers] = useState([]);
  const [showUserForm, setShowUserForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (user && user.role === 'admin') {
      if (currentTab === 'vacancies') {
        fetchVacancies();
      } else if (currentTab === 'users') {
        fetchUsers();
      }
    }
  }, [currentTab, user]);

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
        if (data.data.role !== 'admin') {
          alert('Access denied. Admin privileges required.');
          navigate('/candidate-centre');
          return;
        }
        setUser(data.data);
      } else {
        localStorage.removeItem('token');
        navigate('/candidate-centre');
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      navigate('/candidate-centre');
    } finally {
      setLoading(false);
    }
  };

  const fetchVacancies = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/vacancies?isActive=false`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setVacancies(data.data);
      }
    } catch (error) {
      console.error('Error fetching vacancies:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/users`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setUsers(data.data);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    navigate('/candidate-centre');
  };

  const handleDeleteVacancy = async (id) => {
    if (!window.confirm('Are you sure you want to delete this vacancy?')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/vacancies/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        alert('Vacancy deleted successfully');
        fetchVacancies();
      }
    } catch (error) {
      console.error('Error deleting vacancy:', error);
      alert('Failed to delete vacancy');
    }
  };

  const handleToggleVacancy = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/vacancies/${id}/toggle`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        fetchVacancies();
      }
    } catch (error) {
      console.error('Error toggling vacancy:', error);
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/users/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        alert('User deleted successfully');
        fetchUsers();
      } else {
        alert(data.message || 'Failed to delete user');
      }
    } catch (error) {
      console.error('Error deleting user:', error);
      alert('Failed to delete user');
    }
  };

  const handleToggleUser = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/users/${id}/toggle`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        fetchUsers();
      }
    } catch (error) {
      console.error('Error toggling user:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#EA8B3C]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src="/assets/images/testa-care-logo.png" alt="Testa Care" className="h-12" />
            <span className="text-xl font-semibold text-gray-700">Admin Portal</span>
          </div>
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 rounded transition"
            >
              <span className="font-medium text-gray-700">{user?.name}</span>
              <span className="text-sm text-gray-500">▼</span>
            </button>
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg border rounded z-50">
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-4">
            <button
              onClick={() => setCurrentTab('vacancies')}
              className={`px-6 py-4 font-medium transition ${
                currentTab === 'vacancies'
                  ? 'text-[#EA8B3C] border-b-2 border-[#EA8B3C]'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              📋 Manage Vacancies
            </button>
            <button
              onClick={() => setCurrentTab('users')}
              className={`px-6 py-4 font-medium transition ${
                currentTab === 'users'
                  ? 'text-[#EA8B3C] border-b-2 border-[#EA8B3C]'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              👥 Manage Users
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* VACANCIES TAB */}
        {currentTab === 'vacancies' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-semibold text-gray-800">Vacancy Management</h1>
              <button
                onClick={() => {
                  setEditingVacancy(null);
                  setShowVacancyForm(true);
                }}
                className="bg-[#EA8B3C] text-white px-6 py-3 rounded hover:bg-[#d17a2f] transition"
              >
                ➕ Add New Vacancy
              </button>
            </div>

            {showVacancyForm && (
              <VacancyForm
                vacancy={editingVacancy}
                onClose={() => {
                  setShowVacancyForm(false);
                  setEditingVacancy(null);
                }}
                onSave={() => {
                  setShowVacancyForm(false);
                  setEditingVacancy(null);
                  fetchVacancies();
                }}
                apiUrl={API_BASE_URL}
              />
            )}

            <div className="bg-white rounded shadow overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {vacancies.map((vacancy) => (
                    <tr key={vacancy._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{vacancy.title}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{vacancy.location}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{vacancy.type}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          vacancy.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {vacancy.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm space-x-2">
                        <button
                          onClick={() => {
                            setEditingVacancy(vacancy);
                            setShowVacancyForm(true);
                          }}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleToggleVacancy(vacancy._id)}
                          className="text-yellow-600 hover:text-yellow-800"
                        >
                          {vacancy.isActive ? 'Deactivate' : 'Activate'}
                        </button>
                        <button
                          onClick={() => handleDeleteVacancy(vacancy._id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {vacancies.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  No vacancies found. Click "Add New Vacancy" to create one.
                </div>
              )}
            </div>
          </div>
        )}

        {/* USERS TAB */}
        {currentTab === 'users' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-semibold text-gray-800">User Management</h1>
              <button
                onClick={() => {
                  setEditingUser(null);
                  setShowUserForm(true);
                }}
                className="bg-[#EA8B3C] text-white px-6 py-3 rounded hover:bg-[#d17a2f] transition"
              >
                ➕ Add New User
              </button>
            </div>

            {showUserForm && (
              <UserForm
                user={editingUser}
                onClose={() => {
                  setShowUserForm(false);
                  setEditingUser(null);
                }}
                onSave={() => {
                  setShowUserForm(false);
                  setEditingUser(null);
                  fetchUsers();
                }}
                apiUrl={API_BASE_URL}
              />
            )}

            <div className="bg-white rounded shadow overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {users.map((u) => (
                    <tr key={u._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{u.name}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{u.email}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          u.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          u.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {u.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm space-x-2">
                        <button
                          onClick={() => {
                            setEditingUser(u);
                            setShowUserForm(true);
                          }}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleToggleUser(u._id)}
                          className="text-yellow-600 hover:text-yellow-800"
                        >
                          {u.isActive ? 'Deactivate' : 'Activate'}
                        </button>
                        <button
                          onClick={() => handleDeleteUser(u._id)}
                          className="text-red-600 hover:text-red-800"
                          disabled={u._id === user?._id}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {users.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  No users found.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Vacancy Form Component
const VacancyForm = ({ vacancy, onClose, onSave, apiUrl }) => {
  const [formData, setFormData] = useState({
    title: vacancy?.title || '',
    location: vacancy?.location || '',
    type: vacancy?.type || 'Full Time',
    role: vacancy?.role || '',
    description: vacancy?.description || '',
    requirements: vacancy?.requirements || '',
    salary: vacancy?.salary || '',
    closingDate: vacancy?.closingDate ? vacancy.closingDate.split('T')[0] : '',
    isActive: vacancy?.isActive !== undefined ? vacancy.isActive : true
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem('token');
      const url = vacancy
        ? `${apiUrl}/api/vacancies/${vacancy._id}`
        : `${apiUrl}/api/vacancies`;

      const response = await fetch(url, {
        method: vacancy ? 'PUT' : 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (data.success) {
        alert(vacancy ? 'Vacancy updated successfully' : 'Vacancy created successfully');
        onSave();
      } else {
        alert(data.message || 'Failed to save vacancy');
      }
    } catch (error) {
      console.error('Error saving vacancy:', error);
      alert('Failed to save vacancy');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-4 border-b flex justify-between items-center">
          <h2 className="text-2xl font-semibold">{vacancy ? 'Edit Vacancy' : 'Add New Vacancy'}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Job Title *</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Location *</label>
              <input
                type="text"
                required
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Type *</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
              >
                <option>Full Time</option>
                <option>Part Time</option>
                <option>Casual</option>
                <option>Fixed Term Contract</option>
                <option>Permanent</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Role *</label>
            <input
              type="text"
              required
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description *</label>
            <textarea
              required
              rows="4"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Requirements</label>
            <textarea
              rows="3"
              value={formData.requirements}
              onChange={(e) => setFormData({...formData, requirements: e.target.value})}
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Salary</label>
              <input
                type="text"
                value={formData.salary}
                onChange={(e) => setFormData({...formData, salary: e.target.value})}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Closing Date</label>
              <input
                type="date"
                value={formData.closingDate}
                onChange={(e) => setFormData({...formData, closingDate: e.target.value})}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="isActive"
              checked={formData.isActive}
              onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
              className="w-4 h-4"
            />
            <label htmlFor="isActive" className="text-sm font-medium">Active (visible to candidates)</label>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-[#EA8B3C] text-white px-6 py-3 rounded hover:bg-[#d17a2f] transition"
            >
              {vacancy ? 'Update Vacancy' : 'Create Vacancy'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded hover:bg-gray-300 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// User Form Component
const UserForm = ({ user, onClose, onSave, apiUrl }) => {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: '',
    role: user?.role || 'candidate',
    isActive: user?.isActive !== undefined ? user.isActive : true
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem('token');
      const url = user
        ? `${apiUrl}/api/users/${user._id}`
        : `${apiUrl}/api/users`;

      const body = {...formData};
      if (user && !body.password) {
        delete body.password; // Don't send empty password on edit
      }

      const response = await fetch(url, {
        method: user ? 'PUT' : 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      });

      const data = await response.json();
      if (data.success) {
        alert(user ? 'User updated successfully' : 'User created successfully');
        onSave();
      } else {
        alert(data.message || 'Failed to save user');
      }
    } catch (error) {
      console.error('Error saving user:', error);
      alert('Failed to save user');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="px-6 py-4 border-b flex justify-between items-center">
          <h2 className="text-2xl font-semibold">{user ? 'Edit User' : 'Add New User'}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email *</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              disabled={!!user}
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#EA8B3C] disabled:bg-gray-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Password {!user && '*'}
              {user && <span className="text-gray-500 text-xs"> (leave empty to keep current)</span>}
            </label>
            <input
              type="password"
              required={!user}
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Role *</label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
            >
              <option value="candidate">Candidate</option>
              <option value="admin">Admin</option>
              <option value="editor">Editor</option>
              <option value="viewer">Viewer</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="userActive"
              checked={formData.isActive}
              onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
              className="w-4 h-4"
            />
            <label htmlFor="userActive" className="text-sm font-medium">Active</label>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-[#EA8B3C] text-white px-6 py-3 rounded hover:bg-[#d17a2f] transition"
            >
              {user ? 'Update User' : 'Create User'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded hover:bg-gray-300 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminPortal;
