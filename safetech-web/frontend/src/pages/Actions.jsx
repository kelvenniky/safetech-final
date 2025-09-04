import React, { useEffect, useState } from 'react';
import SummaryApi from '../common';
import moment from 'moment';
import { Link } from 'react-router-dom';
import { FaRegUser } from 'react-icons/fa6';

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

  const handlePending = () => {
    const pending = allEmergencies.filter(user => user.status === 'pending');
    setFilteredEmergencies(pending);
  };

  const handleCompleted = () => {
    const completed = allEmergencies.filter(user => user.status === 'completed');
    setFilteredEmergencies(completed);
  };

  const handleCancelled = () => {
    const cancelled = allEmergencies.filter(user => user.status === 'cancelled');
    setFilteredEmergencies(cancelled);
  };

  const handleAll = () => {
    setFilteredEmergencies(allEmergencies);
  };

  return (
    <div className="bg-gray-100 min-h-screen p-4">
      <div className="h-16 w-full bg-white border-b border-gray-200 shadow-md flex items-center justify-between px-4">
        <p className="text-xl text-red-500 font-bold">{Total} Emergencies</p>
        <div className="flex gap-6">
          <button className="text-gray-600 hover:text-red-500 font-semibold" onClick={handleAll}>All</button>
          <button className="text-gray-600 hover:text-red-500 font-semibold" onClick={handlePending}>Pending</button>
          <button className="text-gray-600 hover:text-red-500 font-semibold" onClick={handleCompleted}>Completed</button>
          <button className="text-gray-600 hover:text-red-500 font-semibold" onClick={handleCancelled}>Cancelled</button>
        </div>
      </div>
      <div className="mt-6 mx-4 overflow-y-auto" style={{ maxHeight: '80vh' }}>
        {filteredEmergencies.length > 0 ? (
          filteredEmergencies.slice().reverse().map((el, index) => (
            <div key={index} className="bg-white mb-4 p-4 rounded-lg shadow-sm transition-shadow hover:shadow-lg">
              <div className="flex border-b border-gray-200 pb-3 justify-between items-center">
                <div className="flex gap-3 items-center">
                  <div>
                    <p className="text-md font-semibold">{el.userName}</p>
                    <p className="text-xs text-gray-500">{el.userEmail}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">{moment(el?.createdAt).format('LL')}</p>
                  <p className="font-bold text-red-600 text-xs">{moment(el?.createdAt).fromNow()}</p>
                </div>
              </div>
              <div className="flex justify-between mt-2">
                <div className="flex gap-2">
                  <Link to={`/user/${el.userId}`} className="p-2 border bg-red-100 text-red-800 rounded-md text-sm hover:bg-red-200 transition">View User</Link>
                  <button className="p-2 border bg-red-100 text-red-800 rounded-md text-sm hover:bg-red-200 transition">User Location</button>
                </div>
                <div>
                  <div className={`p-1 border rounded-md text-sm ${el.status === 'completed' ? 'bg-gray-200 text-gray-800' : el.status === 'pending' ? 'bg-yellow-200 text-yellow-800' : 'bg-red-200 text-red-800'}`}>
                    {el?.status}
                  </div>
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