import React, { useEffect, useState } from 'react';
import SummaryApi from '../common';
import moment from 'moment';
import { Link } from 'react-router-dom';

const Actions = () => {
  const [allEmergencies, setAllEmergencies] = useState([]);
  const [filteredEmergencies, setFilteredEmergencies] = useState([]);

  const fetchAllEmergencies = async () => {
    const response = await fetch(SummaryApi.AllEmergencies.url);
    const dataResponse = await response.json();
    setAllEmergencies(dataResponse?.data || []);
    setFilteredEmergencies(dataResponse?.data || []);
  };

  useEffect(() => {
    fetchAllEmergencies();
  }, []);

  const Total = allEmergencies.length;

  const handleFilter = (status) => {
    setFilteredEmergencies(status ? allEmergencies.filter(el => el.status === status) : allEmergencies);
  };

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl text-red-600 font-bold mb-4">{Total} Requests</h2>
        <div className="flex gap-4">
          <button className="text-gray-600 hover:text-red-600 font-semibold" onClick={() => handleFilter(null)}>All</button>
          <button className="text-gray-600 hover:text-red-600 font-semibold" onClick={() => handleFilter('pending')}>Pending</button>
          <button className="text-gray-600 hover:text-red-600 font-semibold" onClick={() => handleFilter('completed')}>Completed</button>
          <button className="text-gray-600 hover:text-red-600 font-semibold" onClick={() => handleFilter('cancelled')}>Cancelled</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {filteredEmergencies.length > 0 ? (
          filteredEmergencies.slice().reverse().map((el, index) => (
            <div key={index} className="bg-white p-5 rounded-lg shadow-lg transition-shadow hover:shadow-xl">
              <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                <div>
                  <p className="text-lg font-semibold">{el.userName}</p>
                  <p className="text-sm text-gray-500">{el.userEmail}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">{moment(el.createdAt).format('LL')}</p>
                  <p className="font-bold text-red-600 text-xs">{moment(el.createdAt).fromNow()}</p>
                </div>
              </div>
              <div className="flex justify-between mt-3">
                <div className="flex gap-3">
                  <Link to={`/user/${el.userId}`} className="p-2 border bg-red-100 text-red-800 rounded-md text-sm hover:bg-red-200 transition">View User</Link>
                </div>
                <div className={`p-1 border rounded-md text-sm ${el.status === 'completed' ? 'bg-gray-200 text-gray-800' : el.status === 'pending' ? 'bg-yellow-200 text-yellow-800' : 'bg-red-200 text-red-800'}`}>
                  {el.status}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-500 p-5">No emergencies found.</div>
        )}
      </div>
    </div>
  );
};

export default Actions;