import React, { useEffect, useState } from "react";
import SummaryApi from "../common";
import { Link } from "react-router-dom";

const Users = () => {
  const [allUsers, setAllUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchAllUsers = async () => {
    const response = await fetch(SummaryApi.AllUsers.url);
    const dataResponse = await response.json();
    setAllUsers(dataResponse?.data || []);
    setFilteredUsers(dataResponse?.data || []);
  };

  useEffect(() => {
    fetchAllUsers();
  }, []);

  useEffect(() => {
    const results = allUsers.filter(
      (user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(results);
  }, [searchTerm, allUsers]);

  const totalPatients = filteredUsers.length;

  const handleFilterByUserType = () => {
    const admins = allUsers.filter((user) => user.userType === "medic");
    setFilteredUsers(admins);
  };

  const handleShowAllUsers = () => {
    setFilteredUsers(allUsers);
    setSearchTerm("");
  };

  const handleShowRegularUsers = () => {
    const regularUsers = allUsers.filter((user) => user.userType === "user");
    setFilteredUsers(regularUsers);
    setSearchTerm("");
  };

  return (
    <div className="mx-5 mt-5  bg-white shadow-lg rounded-lg p-6">
      <div className="flex flex-col md:flex-row items-center justify-between mb-4">
        <div className="flex items-center gap-4 mb-4 md:mb-0">
          <p className="text-3xl font-bold text-red-600">{totalPatients}</p>
          <p className="text-lg">users</p>
        </div>
        <input
          type="text"
          placeholder="Search users..."
          className="border border-red-500 rounded-full px-4 py-2 w-full md:w-1/3"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="overflow-y-auto max-h-screen"> {/* Added scrollable container */}
        <table className="w-full border-collapse rounded-lg shadow-md">
          <thead className="bg-gray-200">
            <tr className="text-center">
              <th className="p-4 text-gray-700 border-r border-gray-300">#</th>
              <th className="p-4 text-gray-700 border-r border-gray-300">Email</th>
              <th className="p-4 text-gray-700 border-r border-gray-300">Name</th>
              <th className="p-4 text-gray-700 border-r border-gray-300">User Role</th>
              <th className="p-4 text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user, index) => (
              <tr
                key={user._id}
                className={`text-center border-b hover:bg-gray-100 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
              >
                <td className="p-4 border-r border-gray-300">{index + 1}</td>
                <td className="p-4 border-r border-gray-300">{user?.email}</td>
                <td className="p-4 border-r border-gray-300">{user?.name}</td>
                <td className="p-4 border-r border-gray-300">{user?.userType}</td>
                <td className="p-4">
                  <Link
                    to={`/user/${user._id}`}
                    className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition duration-150"
                  >
                    View user
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;