import React, { useState, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const CreateIpoForm = ({ onClose }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    priceBand: '',
    openDate: '',
    closeDate: '',
    issueSize: '',
    issueType: '',
    listingDate: '',
    status: 'Upcoming',
    logo: '',
    ipoPrice: '',
    listingPrice: '',
    listingGain: '',
    cmp: '',
    currentReturn: '',
    rhpLink: '',
    drhpLink: '',
  });

  const [logoPreview, setLogoPreview] = useState('');
  const [logoFile, setLogoFile] = useState(null);
  const fileInputRef = useRef();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogoUploadClick = () => fileInputRef.current.click();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogoFile(file);
      setLogoPreview(URL.createObjectURL(file));
    }
  };

  const handleLogoDelete = () => {
    setLogoFile(null);
    setLogoPreview('');
    setFormData((prev) => ({ ...prev, logo: '' }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) return setError('Company Name is required'), false;
    if (!formData.openDate) return setError('Open Date is required'), false;
    if (!formData.closeDate) return setError('Close Date is required'), false;
    setError('');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setError('');

    try {
      let logoUrl = '';

      if (logoFile) {
        const logoFormData = new FormData();
        logoFormData.append('file', logoFile);

        const uploadRes = await axios.post(`${import.meta.env.VITE_API_URL}/api/upload-logo`, logoFormData);
        logoUrl = uploadRes.data.url;
      }

      const newIpo = { ...formData, logo: logoUrl };
      await axios.post(`${import.meta.env.VITE_API_URL}/api/ipos`, newIpo);
      alert("New IPO Created");
      navigate('/admin/manage-ipo');
    
    } catch (err) {
      console.error('Create IPO error:', err);
      setError('Failed to create IPO. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow p-8 w-full max-w-5xl mx-auto border border-gray-200">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">IPO - Subscription</h1>
          <p className="text-sm text-gray-500">Enter IPO details below</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-[#007bfe] text-white px-5 py-2 rounded-md text-sm hover:bg-blue-600 transition disabled:opacity-50"
          >
            {loading ? 'Creating...' : 'Create'}
          </button>
          <button
            onClick={onClose}
            className="border border-blue-300 text-gray-700 px-5 py-2 rounded-md text-sm hover:bg-gray-100 transition"
          >
            Cancel
          </button>
        </div>
      </div>

      {error && <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Logo Upload */}
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-2">Company Logo</label>
          <div className="flex items-center gap-4">
            {logoPreview ? (
              <img src={logoPreview} alt="Logo" className="w-16 h-16 border rounded object-contain" />
            ) : (
              <div className="w-16 h-16 border rounded flex items-center justify-center text-gray-400">No Logo</div>
            )}
            <div className="flex gap-2">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                style={{ display: 'none' }}
                accept="image/*"
              />
              <button
                type="button"
                onClick={handleLogoUploadClick}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-600"
              >
                Upload
              </button>
              {logoPreview && (
                <button
                  type="button"
                  onClick={handleLogoDelete}
                  className="bg-red-500 text-white px-4 py-1 rounded-lg text-sm hover:bg-red-600"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Form Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { name: 'name', label: 'Company Name *' },
            { name: 'priceBand', label: 'Price Band' },
            { name: 'openDate', label: 'Open Date *', type: 'date' },
            { name: 'closeDate', label: 'Close Date *', type: 'date' },
            { name: 'issueSize', label: 'Issue Size' },
            { name: 'issueType', label: 'Issue Type' },
            { name: 'listingDate', label: 'Listing Date', type: 'date' },
          ].map(({ name, label, type = 'text' }) => (
            <div key={name}>
              <label className="text-sm font-medium text-gray-700">{label}</label>
              <input
                name={name}
                type={type}
                value={formData[name]}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 text-sm"
                required={label.includes('*')}
              />
            </div>
          ))}
          <div>
            <label className="text-sm font-medium text-gray-700">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
            >
              <option>Upcoming</option>
              <option>Ongoing</option>
              <option>New Listed</option>
            </select>
          </div>
        </div>

        <h3 className="text-sm font-bold text-gray-700 mt-8 mb-4 uppercase">New Listed IPO Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            'ipoPrice',
            'listingPrice',
            'listingGain',
            'cmp',
            'currentReturn',
            'rhpLink',
            'drhpLink',
          ].map((field) => (
            <div key={field}>
              <label className="text-sm font-medium text-gray-700 capitalize">{field.replace(/([A-Z])/g, ' $1')}</label>
              <input
                name={field}
                value={formData[field]}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 text-sm"
              />
            </div>
          ))}
        </div>
      </form>
    </div>
  );
};

export default CreateIpoForm;
