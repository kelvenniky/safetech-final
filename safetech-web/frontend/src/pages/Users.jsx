import React, { useEffect, useState } from "react";
import SummaryApi from "../common";
import { TiFilter } from "react-icons/ti";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { Link } from "react-router-dom";
import moment from "moment";

const Users = () => {
  const [allUsers, setAllUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchAllUsers = async () => {
    const response = await fetch(SummaryApi.AllUsers.url);
    const dataResponse = await response.json();
    setAllUsers(dataResponse?.data || []);
    setFilteredUsers(dataResponse?.data || []); // Initialize filtered users
  };

  useEffect(() => {
    fetchAllUsers();
  }, []);

  useEffect(() => {
    // Filter users based on search term
    const results = allUsers.filter(
      (user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(results);
  }, [searchTerm, allUsers]); // Run effect when search term or all users change

  const totalPatients = filteredUsers.length;

  // Handler to filter users by userType "Admin"
  const handleFilterByUserType = () => {
    const admins = allUsers.filter((user) => user.userType === "medic");
    setFilteredUsers(admins);
  };

  // Handler to show all users
  const handleShowAllUsers = () => {
    setFilteredUsers(allUsers);
    setSearchTerm(""); // Reset search term when showing all users
  };

  // Handler to filter regular users
  const handleShowRegularUsers = () => {
    const regularUsers = allUsers.filter((user) => user.userType === "user");
    setFilteredUsers(regularUsers);
    setSearchTerm(""); // Reset search term when showing regular users
  };

  return (
    <div className="mx-5 mt-5  overflow-y-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-28">
          <div className="flex items-center gap-1">
            <p className="text-5xl text-red-600">{totalPatients}</p>
            <p>users</p>
          </div>
          <input
            type="text"
            placeholder="Search users..."
            className="border border-red-500 rounded-full px-4 py-2"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 ">
          <div
            onClick={handleShowAllUsers}
            className="px-3 py-2 border border-red-500 cursor-pointer rounded-full"
          >
            <p>All Users</p>
          </div>
          <div
            onClick={handleShowRegularUsers}
            className="px-3 py-2 border border-red-500 cursor-pointer rounded-full"
          >
            <p>Regular Users</p>
          </div>
          <div
            onClick={handleFilterByUserType}
            className="px-3 py-2 border border-red-500 cursor-pointer rounded-full"
          >
            Ambulance Personnels
          </div>
        </div>
      </div>

      <table className="w-full border-collapse rounded-lg mt-10 shadow-lg">
  <thead className="bg-gray-200">
    <tr className="text-center border-b-2">
      <th className="p-4 text-gray-700">Sr.</th>
      <th className="p-4 text-gray-700">Email</th>
      <th className="p-4 text-gray-700">Name</th>
      <th className="p-4 text-gray-700">User Type</th>
      <th className="p-4 text-gray-700">Actions</th>
    </tr>
  </thead>
  <tbody>
    {filteredUsers.map((user, index) => (
      <tr
        key={user._id}
        className={`text-center border-b hover:bg-gray-100 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
      >
        <td className="p-4">
          <p>{index + 1}</p>
        </td>
        <td className="p-4">
          <p>{user?.email}</p>
        </td>
        <td className="p-4">
          <p>{user?.name}</p>
        </td>
        <td className="p-4">
          <p>{user?.userType}</p>
        </td>
        <td className="p-4">
          <Link
            to={`/user/${user._id}`}
            className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition duration-150"
          >
            View
          </Link>
        </td>
      </tr>
    ))}
  </tbody>
</table>
    </div>
  );
};

export default Users;
