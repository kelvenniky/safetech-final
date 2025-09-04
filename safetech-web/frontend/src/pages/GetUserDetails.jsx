import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import SummaryApi from "../common";
import { FaArrowLeft, FaUserCircle } from "react-icons/fa";
import { BsFillPersonFill, BsMailbox, BsThreeDots } from "react-icons/bs";
import female from "../assets/female.jpeg";
import { AiFillHome } from "react-icons/ai";
import { MdAddCall, MdDateRange, MdLocalPhone, MdMail, MdOutlineHistory, MdOutlinePermContactCalendar } from "react-icons/md";

const GetUserDetails = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [emerg, setEmerg] = useState([]);
  const params = useParams();

  const fetchUserDetails = async () => {
    try {
      const userId = params?.id;
      const response = await fetch(`${SummaryApi.getUserDetails.url}/${userId}`);
      const dataResponse = await response.json();
      setData(dataResponse?.data || null);
    } catch (error) {
      console.error("Error fetching user details:", error);
    }
  };

  const fetchUserEmergencies = async () => {
    try {
      const userId = params?.id;
      const response = await fetch(`${SummaryApi.UserEmergency.url}/${userId}`);
      const dataResponse = await response.json();
      setEmerg(dataResponse?.data || []);
  console.log('emergencies', dataResponse?.data);
    } catch (error) {
      console.error("Error fetching user emergencies:", error);
    }
  };

  useEffect(() => {
    fetchUserDetails();
    fetchUserEmergencies();
  }, []);

  const handleNavigation = () => {
    navigate("/users");
  };

  if (!data) {
    return <div className="text-center mt-10">Loading...</div>; // Loading state
  }

  return (
    <div className="bg-white rounded-lg shadow-md mx-6 my-4 p-6">
      <div className="flex items-center gap-4 mb-6">
        <FaArrowLeft onClick={handleNavigation} className="text-teal-600 cursor-pointer" size={26} />
        <h1 className="text-2xl font-bold text-teal-600">User Profile</h1>
      </div>

      <div className="flex flex-wrap justify-between gap-6">
        <div className="flex-1 bg-gray-100 p-4 rounded-md shadow-md">
          <div className="flex justify-between items-center">
            <BsThreeDots size={20} />
           <FaUserCircle size={80} className="text-gray-300" />



          </div>
          <h2 className="text-lg font-bold mt-2"> {data.name} Afutu</h2>
       <div className="flex items-center justify-between">
           <div className="mt-2">
            <div className="flex items-center mt-2">
              <MdLocalPhone className="text-teal-600" />
              <span className="ml-2 font-semibold text-gray-700">{data.contact}</span>
            </div>
            <div className="flex items-center mt-2">
              <MdMail  className="text-teal-600" />
              <span className="ml-2 font-semibold text-gray-700">{data.email}</span>
            </div>
            <div className="flex items-center mt-2">
              <AiFillHome className="text-teal-600" />
              <span className="ml-2 font-semibold text-gray-700">{data.HNO}</span>
            </div>
             <div className="flex items-center mt-2">
              <BsFillPersonFill  className="text-teal-600" />
              <span className="ml-2 font-semibold text-gray-700">{data.gender}</span>
            </div>
          </div>
            <div className="mt-2">
            <div className="flex items-center mt-2">
              <MdAddCall className="text-teal-600" />
              <span className="ml-2 font-semibold text-gray-700">{data.NOK}</span>
            </div>
            <div className="flex items-center mt-2">
              <MdOutlinePermContactCalendar  className="text-teal-600" />
              <span className="ml-2 font-semibold text-gray-700">{data.econtact}</span>
            </div>
             <div className="flex items-center mt-2">
              <MdDateRange  className="text-teal-600" />
              <span className="ml-2 font-semibold text-gray-700">{data.dob}</span>
            </div>
           
            
          </div>
       </div>
        </div>

        <div className="flex-1 bg-gray-100 p-4 rounded-md shadow-md">
          <h3 className="text-lg font-bold mb-3">Emergency History</h3>
          {emerg.length > 0 ? (
            emerg.slice(0,10).map((emergency, index) => (
              <div key={index} className="flex items-center mt-2">
                <MdOutlineHistory className="text-teal-600" />
<span className="ml-2 text-gray-700 text-xs">
  {new Date(emergency.createdAt).toLocaleString("en-US", {
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })}
</span>                <span className="ml-2 text-xs text-ellipsis line-clamp-1  w-64 text-gray-700">{emergency.address}</span>
 <span className="ml-2 text-xs text-ellipsis line-clamp-1   text-gray-700"> {emergency.status ||     "null"}</span>

              </div>
            ))
          ) : (
            <p className="text-gray-600">No emergencies logged.</p>
          )}
        </div>
      </div>

      <div className="bg-gray-100 p-4 rounded-md shadow-md mt-6">
        <h3 className="text-lg font-bold mb-3">Medical Background</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border border-gray-300 rounded-md p-2">
            <h4 className="font-semibold">Sickling</h4>
            <p className="text-gray-700">{data.sickling}</p>
          </div>
          <div className="border border-gray-300 rounded-md p-2">
            <h4 className="font-semibold">Blood Type</h4>
            <p className="text-gray-700">{data.blood}</p>
          </div>
          <div className="border border-gray-300 rounded-md p-2">
            <h4 className="font-semibold">Allergies</h4>
            <p className="text-gray-700">
              {data.allergies && data.allergies.length > 0 ? data.allergies.join(", ") : "No allergies listed."}
            </p>
          </div>
          <div className="border border-gray-300 rounded-md p-2">
            <h4 className="font-semibold">Conditions</h4>
            <p className="text-gray-700">
              {data.conditions && data.conditions.length > 0 ? data.conditions.join(", ") : "No conditions listed."}
            </p>
          </div>
             <div className="border border-gray-300 rounded-md p-2">
            <h4 className="font-semibold">Medications</h4>
            <p className="text-gray-700">
              {data.medications && data.medications.length > 0 ? data.medications.join(", ") : "No medications listed."}
            </p>
          </div>
            <div className="border border-gray-300 rounded-md p-2">
            <h4 className="font-semibold">Additional Information</h4>
            <p className="text-gray-700">
              {data.addInfo && data.addInfo.length > 0 ? data.addInfo.join(", ") : "No additional Information"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GetUserDetails;