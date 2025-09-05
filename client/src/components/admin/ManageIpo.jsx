import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Trash2, Eye } from 'lucide-react';
import EditIpoForm from './EditIpoForm';

const getStatusBadge = (status) => {
  const base = "px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap";
  switch (status) {
    case "Ongoing":
      return <span className={`${base} bg-green-100 text-green-600`}>{status}</span>;
    case "Upcoming":
      return <span className={`${base} bg-yellow-100 text-yellow-600`}>{status}</span>;
    case "New Listed":
      return <span className={`${base} bg-red-100 text-red-600`}>{status}</span>;
    default:
      return <span className={`${base} bg-gray-100 text-gray-600`}>{status}</span>;
  }
};

const ManageIpo = () => {
  const [selectedIpo, setSelectedIpo] = useState(null);
  const [ipoData, setIpoData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creatingNew, setCreatingNew] = useState(false); // flag for new IPO

  const fetchIpoData = () => {
    setLoading(true);
    axios.get(`${import.meta.env.VITE_API_URL}/api/ipos`)
      .then(response => {
        setIpoData(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching IPO data:", error);
        setLoading(false);
      });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this IPO?');
    if (!confirmed) return;
  
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/ipos/${id}`);
      setIpoData((prev) => prev.filter((ipo) => ipo._id !== id)); // ✅ correct state
    } catch (error) {
      console.error('Failed to delete IPO:', error);
      alert('Failed to delete IPO. Please try again.');
    }
  };
  

  useEffect(() => {
    fetchIpoData();
  }, []);

  
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 w-full overflow-x-auto">
     

      {loading ? (
        <p className="text-sm">Loading...</p>
      ) : selectedIpo || creatingNew ? (
        <EditIpoForm
          ipo={creatingNew ? null : selectedIpo}
          onClose={() => {
            setSelectedIpo(null);
            setCreatingNew(false);
          }}
          onUpdated={() => {
            fetchIpoData();
            setSelectedIpo(null);
            setCreatingNew(false);
          }}
        />
      ) : (
        <>
 <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Upcoming IPO | Dashboard</h2>
        <button
          onClick={() => setCreatingNew(true)}
          className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Add +
        </button>
      </div>          <table className="min-w-full text-sm text-gray-700 table-auto">
            <thead className="text-center font-semibold text-gray-800">
              <tr>
                {[
                  "Company", "Price Band", "Open", "Close",
                  "Issue Size", "Issue Type", "Listing Date", "Status",
                  "Action", "Delete/View"
                ].map((header, idx) => (
                  <th key={idx} className="px-4 py-5 whitespace-nowrap">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ipoData.map((ipo, index) => (
                <tr
                  key={ipo._id}
                  className={`${index % 2 === 0 ? 'bg-gray-100 shadow-md' : 'bg-white'} transition`}
                >
                  <td className="px-4 py-3 truncate max-w-[150px] whitespace-nowrap">{ipo.name}</td>
                  <td className="px-4 py-3 truncate whitespace-nowrap">{ipo.priceBand}</td>
                  <td className="px-4 py-3 truncate whitespace-nowrap">{ipo.openDate}</td>
                  <td className="px-4 py-3 truncate whitespace-nowrap">{ipo.closeDate}</td>
                  <td className="px-4 py-3 truncate whitespace-nowrap">{ipo.issueSize}</td>
                  <td className="px-4 py-3 truncate whitespace-nowrap">{ipo.issueType}</td>
                  <td className="px-4 py-3 truncate whitespace-nowrap">{ipo.listingDate}</td>
                  <td className="px-4 py-3">{getStatusBadge(ipo.status)}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => setSelectedIpo(ipo)}
                      className="bg-[#7F56D9] text-white px-3 py-1 rounded-md text-xs hover:bg-[#6941C6] whitespace-nowrap"
                    >
                      Update
                    </button>
                  </td>
                  <td className="px-4 py-3 flex items-center gap-2">
                    <button className="text-red-500 hover:text-red-700" onClick={() => handleDelete(ipo._id)}>
                      <Trash2 size={16} />
                    </button>
                    <button className="text-blue-500 hover:text-blue-700">
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Static Pagination */}
          <div className="mt-5 flex justify-end gap-1 text-xs">
            <button className="px-3 py-1 rounded border border-gray-300 text-gray-700 bg-white hover:bg-gray-100">1</button>
            <button className="px-3 py-1 rounded border border-gray-300 text-gray-700 bg-white hover:bg-gray-100">2</button>
            <button className="px-3 py-1 rounded border border-gray-300 text-gray-500 bg-white" disabled>...</button>
            <button className="px-3 py-1 rounded border border-gray-300 text-gray-700 bg-white hover:bg-gray-100">10</button>
          </div>
        </>
      )}
    </div>
  );
};

export default ManageIpo;
