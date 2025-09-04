import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import SummaryApi from "../common";
import { FaArrowLeft } from "react-icons/fa6";

const EmergencyDetails = () => {
  const navigate = useNavigate();
  const [userId, setUserId] = useState([])
  const [emergency, setEmergency] = useState(null); 
  const params = useParams();

  // Log URL parameters

  const fetchEmergencyDetails = async () => {
    try {
      const emergencyId = params?.id; // Ensure this is the correct ID
      if (!emergencyId) {
        console.error("Emergency ID is required.");
        return; // Prevent fetching if ID is not present
      }

      const response = await fetch(`${SummaryApi.GetLiveEmerg.url}/${emergencyId}`, {
        method: 'GET',
        headers: {
          "Content-Type": "application/json",
        },
      });

      const dataResponse = await response.json();
      if (dataResponse.success) {
        setEmergency(dataResponse.data); 

        setUserId( dataResponse.data.userId)
                console.log('userId', userId);

      } else {
        console.error("Error fetching emergency details:", dataResponse.message);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  useEffect(() => {
    fetchEmergencyDetails();
  }, []);

  useEffect(() => {
    console.log('userId', userId);
}, [userId]);

  const handleNavigation = () => {
    navigate("/overview");
  };

  const [data, setData] = useState(null);

  const fetchUserDetails = async () => {
    try {
      const userId = params?.id;
      const response = await fetch(`${SummaryApi.getUserDetails.url}/${userId}`);
      const dataResponse = await response.json();
      setData(dataResponse?.data || null);
      console.log('you dtaa', dataResponse?.data);

    } catch (error) {
      console.error("Error fetching user details:", error);
    }
  };

    useEffect(() => {
      fetchUserDetails();
    }, []);


  

  return (
    <div className="rounded-md bg-white mx-6 my-4 p-4">
      <div className="flex items-center gap-4 mt-4 pb-4 ">
        <FaArrowLeft onClick={handleNavigation} className="text-teal-600" style={{ fontSize: 26 }} />
        <p className="text-2xl font-semibold text-teal-600">Emergency Details</p>
      </div>
      {emergency ? (
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold">{emergency.title}</h3>
          <p>{emergency.description}</p>
          <p><strong>User Name:</strong> {emergency.userName}</p>
          <p><strong>User Email:</strong> {emergency.userEmail}</p>
          <p><strong>Address:</strong> {emergency.address}</p>
          <p><strong>Status:</strong> {emergency.status}</p>
          <p><strong>Closest Medic ID:</strong> {emergency.closestMedicId}</p>
          <p><strong>Created At:</strong> {new Date(emergency.createdAt).toLocaleString()}</p>
          <p><strong>Updated At:</strong> {new Date(emergency.updatedAt).toLocaleString()}</p>
          <p><strong>Hospital Address:</strong> {emergency.hospitalAddress || "N/A"}</p>
          <p><strong>Hospital Location:</strong> {emergency.hospitalLocation.latitude ? `${emergency.hospitalLocation.latitude}, ${emergency.hospitalLocation.longitude}` : "N/A"}</p>
        </div>
      ) : (
        <p className="text-gray-500">Loading emergency details...</p>
      )}
    </div>
  );
};

export default EmergencyDetails;