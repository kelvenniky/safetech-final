import React, { useEffect, useState, useContext } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import SummaryApi from "../common";
import { StoreContext } from "../context/StoreContext";
import moment from "moment";

const ReportScreen = () => {
  const [allEmergencies, setAllEmergencies] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [medics, setMedics] = useState([]);

  const { userDetails } = useContext(StoreContext);

  useEffect(() => {
    const fetchData = async () => {
      const emergenciesResponse = await fetch(SummaryApi.AllEmergencies.url);
      const emergenciesData = await emergenciesResponse.json();
      setAllEmergencies(emergenciesData?.data || []);

      const usersResponse = await fetch(SummaryApi.AllUsers.url);
      const usersData = await usersResponse.json();
      setAllUsers(usersData?.data || []);

      const medicsResponse = await fetch(SummaryApi.AllMedics.url);
      const medicsData = await medicsResponse.json();
      setMedics(medicsData?.data || []);
    };

    fetchData();
  }, []);

  // Prepare data for charts
  const emergencyData = allEmergencies.map(emergency => ({
    name: moment(emergency.createdAt).format('MMMM Do YYYY'),
    count: 1, // Each emergency counts as one
  })).reduce((acc, curr) => {
    const existing = acc.find(item => item.name === curr.name);
    if (existing) {
      existing.count += curr.count;
    } else {
      acc.push(curr);
    }
    return acc;
  }, []);

  const userData = [
    { name: 'Users', count: allUsers.length },
    { name: 'Medics', count: medics.length },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Overview Report</h1>

      <h2 className="text-2xl mb-4">Emergency Trends</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={emergencyData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="count" fill="#ff0000" />
        </BarChart>
      </ResponsiveContainer>

      <h2 className="text-2xl mb-4">User and Medic Overview</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={userData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="count" fill="gray" />
        </BarChart>
      </ResponsiveContainer>

      <h2 className="text-2xl mb-4">All Emergencies</h2>
      <div className="bg-white p-4 rounded-lg shadow-md">
        <ul>
          {allEmergencies.map(emergency => (
            <li key={emergency._id}>
              <strong>User:</strong> {emergency.userName} <br />
              <strong>Status:</strong> {emergency.status} <br />
              <strong>Address:</strong> {emergency.address} <br />
              <strong>Created At:</strong> {moment(emergency.createdAt).fromNow()} <br />
              <hr />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ReportScreen;