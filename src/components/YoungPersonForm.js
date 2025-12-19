import React, { useState } from 'react';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || '';

const YoungPersonForm = () => {
  const [formData, setFormData] = useState({
    youngPersonName: '',
    homeName: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: null, message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    try {
      const composedMessage = `Young person: ${formData.youngPersonName.trim()}
Home: ${formData.homeName.trim()}

Message:
${formData.message.trim()}`;

      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.youngPersonName.trim(),
          email: formData.email.trim(),
          message: composedMessage
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.message || 'Unable to send your update. Please try again.');
      }

      setStatus({
        type: 'success',
        message: data?.message || 'Thank you for getting in touch.'
      });
      setFormData({
        youngPersonName: '',
        homeName: '',
        email: '',
        message: ''
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Something went wrong. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-orange-500">Young Person</p>
          <h2 className="text-4xl md:text-5xl font-light text-[#2c5f7c]">Send us a quick update</h2>
          <p className="mt-4 text-lg text-[#2c5f7c]">
            Let us know how you're doing or what you need from the Testa Care team. Your message goes directly to our
            support office.
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-semibold text-[#2c5f7c] mb-2" htmlFor="youngPersonName">
              Young person&apos;s name<span className="text-orange-500">*</span>
            </label>
            <input
              id="youngPersonName"
              name="youngPersonName"
              type="text"
              required
              value={formData.youngPersonName}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#2c5f7c] mb-2" htmlFor="homeName">
              Name of your home<span className="text-orange-500">*</span>
            </label>
            <input
              id="homeName"
              name="homeName"
              type="text"
              required
              value={formData.homeName}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#2c5f7c] mb-2" htmlFor="email">
              Your email address<span className="text-orange-500">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#2c5f7c] mb-2" htmlFor="message">
              Your message<span className="text-orange-500">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows="6"
              required
              value={formData.message}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
            ></textarea>
          </div>

          {status.type && (
            <div
              className={`text-sm px-4 py-3 rounded ${
                status.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
              }`}
            >
              {status.message}
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#EA8B3C] text-white px-8 py-3 rounded-full font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sending...' : 'Send message'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default YoungPersonForm;
