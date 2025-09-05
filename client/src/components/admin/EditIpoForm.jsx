import React, { useState, useRef } from 'react';
import axios from 'axios';

const EditIpoForm = ({ ipo, onClose, onUpdated }) => {
  const isCreate = !ipo;

  const [formData, setFormData] = useState({
    name: ipo?.name || '',
    priceBand: ipo?.priceBand || '',
    openDate: ipo?.openDate || '',
    closeDate: ipo?.closeDate || '',
    issueSize: ipo?.issueSize || '',
    issueType: ipo?.issueType || '',
    listingDate: ipo?.listingDate || '',
    status: ipo?.status || 'Upcoming',
    logo: ipo?.logo || '',
    ipoPrice: ipo?.ipoPrice || '',
    listingPrice: ipo?.listingPrice || '',
    listingGain: ipo?.listingGain || '',
    cmp: ipo?.cmp || '',
    currentReturn: ipo?.currentReturn || '',
    rhpLink: ipo?.rhpLink || '',
    drhpLink: ipo?.drhpLink || '',
  });

  const [logoPreview, setLogoPreview] = useState(ipo?.logo || '');
  const [logoFile, setLogoFile] = useState(null);
  const fileInputRef = useRef();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogoUploadClick = () => {
    fileInputRef.current.click();
  };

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
    if (!formData.name.trim()) {
      setError('Company Name is required');
      return false;
    }
    if (!formData.openDate) {
      setError('Open Date is required');
      return false;
    }
    if (!formData.closeDate) {
      setError('Close Date is required');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (!isCreate && !ipo?._id) {
      setError('Missing IPO ID for update');
      return;
    }

    setLoading(true);
    setError('');

    try {
      let logoUrl = formData.logo;

      if (logoFile) {
        const logoFormData = new FormData();
        logoFormData.append('file', logoFile);

        const uploadRes = await axios.post(`${import.meta.env.VITE_API_URL}/api/upload-logo`, logoFormData);
        logoUrl = uploadRes.data.url;
      }

      const updatedData = { ...formData, logo: logoUrl };

      if (isCreate) {
        await axios.post(`${import.meta.env.VITE_API_URL}/api/ipos`, updatedData);
      } else {
        await axios.put(`${import.meta.env.VITE_API_URL}/api/ipos/${ipo._id}`, updatedData);
      }

      onUpdated();
      onClose();
    } catch (err) {
      console.error('Error saving IPO:', err);
      setError('Failed to save IPO. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow p-8 w-full max-w-5xl mx-auto border border-gray-200">
      {/* Top Title */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">Upcoming IPO Information</h1>
          <p className="text-sm text-gray-500">Manage your IPO details</p>
        </div>
        
        <div className="flex justify-end gap-3">
          <form onSubmit={handleSubmit} >
          <button
            type="submit"
            disabled={loading}
            className="bg-[#007bfe] text-white px-5 py-2 rounded-md text-sm hover:bg-blue-600 transition disabled:opacity-50"
          >
            {loading ? (isCreate ? 'Creating...' : 'Updating...') : isCreate ? 'Create' : 'Update'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="border border-blue-300 text-gray-700 px-5 py-2 rounded-md text-sm hover:bg-gray-100 transition"
          >
            Cancel
          </button>
          </form>
        </div>
      </div>
    
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Error Message */}
        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4">{error}</div>
        )}

        {/* Logo Upload */}
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-2">Company Logo</label>
          <div className="flex items-center gap-4">
            {logoPreview ? (
              <img
                src={logoPreview}
                alt="Company Logo"
                className="w-16 h-16 rounded border object-contain"
              />
            ) : (
              <div className="w-16 h-16 border rounded flex items-center justify-center text-sm text-gray-400">
                No Logo
              </div>
            )}
            <div className="flex gap-2">
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleFileChange}
                accept="image/*"
              />
              <button
                type="button"
                onClick={handleLogoUploadClick}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-600"
              >
                Upload Logo
              </button>
              <button
                type="button"
                onClick={handleLogoDelete}
                className="bg-red-500 text-white px-4 py-1 rounded-lg text-sm hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm text-gray-700 font-medium">Company Name *</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
              required
            />
          </div>
          <div>
            <label className="text-sm text-gray-700 font-medium">Price Band</label>
            <input
              name="priceBand"
              value={formData.priceBand}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
            />
          </div>
          <div>
            <label className="text-sm text-gray-700 font-medium">Open Date *</label>
            <input
              type="date"
              name="openDate"
              value={formData.openDate}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
              required
            />
          </div>
          <div>
            <label className="text-sm text-gray-700 font-medium">Close Date *</label>
            <input
              type="date"
              name="closeDate"
              value={formData.closeDate}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
              required
            />
          </div>
          <div>
            <label className="text-sm text-gray-700 font-medium">Issue Size</label>
            <input
              name="issueSize"
              value={formData.issueSize}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
            />
          </div>
          <div>
            <label className="text-sm text-gray-700 font-medium">Issue Type</label>
            <input
              name="issueType"
              value={formData.issueType}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
            />
          </div>
          <div>
            <label className="text-sm text-gray-700 font-medium">Listing Date</label>
            <input
              type="date"
              name="listingDate"
              value={formData.listingDate}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
            />
          </div>
          <div>
            <label className="text-sm text-gray-700 font-medium">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 text-sm bg-white"
            >
              <option value="Upcoming">Upcoming</option>
              <option value="Ongoing">Ongoing</option>
              <option value="New Listed">New Listed</option>
            </select>
          </div>
        </div>

        {/* Listing Details */}
        <div>
          <h3 className="text-sm font-bold text-gray-700 mb-4 uppercase">
            New Listed IPO Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-gray-700">IPO Price</label>
              <input
                name="ipoPrice"
                value={formData.ipoPrice}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Listing Price</label>
              <input
                name="listingPrice"
                value={formData.listingPrice}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Listing Gain</label>
              <input
                name="listingGain"
                value={formData.listingGain}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">CMP</label>
              <input
                name="cmp"
                value={formData.cmp}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Current Return</label>
              <input
                name="currentReturn"
                value={formData.currentReturn}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">RHP</label>
              <input
                name="rhpLink"
                value={formData.rhpLink}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">DRHP</label>
              <input
                name="drhpLink"
                value={formData.drhpLink}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Buttons */}
       
      </form>
    </div>
  );
};

export default EditIpoForm;
