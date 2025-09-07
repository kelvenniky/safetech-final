import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import SummaryApi from "../common";
import { FaArrowLeft } from "react-icons/fa";
import { BsFillPersonFill, BsMailbox, BsThreeDots } from "react-icons/bs";
import { AiFillHome } from "react-icons/ai";
import {
  MdAddCall,
  MdLocalPhone,
  MdMail,
  MdOutlineHistory,
  MdOutlinePermContactCalendar,
} from "react-icons/md";

const GetUserDetails = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [emerg, setEmerg] = useState([]);
  const params = useParams();

  const fetchUserDetails = async () => {
    try {
      const userId = params?.id;
      const response = await fetch(
        `${SummaryApi.getUserDetails.url}/${userId}`
      );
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
    <div className=" rounded-lg shadow-lg mx-4 my-6 p-6">
      <div className="flex items-center gap-4 mb-6">
        <FaArrowLeft
          onClick={handleNavigation}
          className="text-red-600 cursor-pointer hover:text-red-800 transition"
          size={26}
        />
        <h1 className="text-2xl font-bold text-red-600"> Profile</h1>
      </div>

      <div className="grid gap-4 w-full">
        <h3 className="text-lg font-bold mb-3">User Details</h3>
        <div className="w-1/2  bg-gray-100 p-4 rounded-md shadow-md">
          <div>
            <p className="text-center">
              Kwame Nkrumah University of science and Technology
            </p>
          </div>
         {
          data?.userType === 'user' ?(
             <div className="flex justify-between items-center mb-4">
            <div>
              <div className="mt-4 flex items-center  gap-20">
               <div>
                 <p className="text-xs font-bold">User Name</p>
                <h2 className="text-lg font-bold">{data.name || 'N/A'}</h2>
               </div>
               <div>
                 <p className="text-xs font-bold">Role</p>
                <h2 className="text-lg font-bold">{data.userType || 'N/A'}</h2>
               </div>
              </div>
              <div className="flex items-center justify-between mt-4">
                <div className="mt-2 flex items-center justify-between gap-20">
                <div >
                    <div>
                    <p className="text-xs font-bold">Contact</p>
                    <DetailItem
                      icon={<MdLocalPhone className="text-red-600" />}
                      text={data.contact}
                    />
                  </div>
                  <div>
                      <p className="text-xs font-bold">Email</p>
                    <DetailItem
                      icon={<MdMail className="text-red-600" />}
                      text={data.email}
                    />
                  </div>
                  <div>
                    <p className="text-xs font-bold">StudentId</p>
                    <DetailItem
                    icon={<AiFillHome className="text-red-600" />}
                    text={data.studentId || 'N/A'}
                  />
                  </div>
                </div>
                <div>
                   <div>
                     <p className="text-xs font-bold">Course of Study</p>
                     <DetailItem
                    icon={
                      <MdOutlinePermContactCalendar className="text-red-600" />
                    }
                    text={data.course || 'N/A'}
                  />
                   </div>
                   <div>
                       <p className="text-xs font-bold">Year</p>

                      <DetailItem
                    icon={<MdAddCall className="text-red-600" />}
                    text={data.year || 'N/A'}
                  />
                   </div>
                  
                 <div>
                                         <p className="text-xs font-bold">Residence</p>

                   <DetailItem
                    icon={<BsFillPersonFill className="text-red-600" />}
                    text={data.residence || 'N/A'}
                  />
                 </div>
                </div>
                </div>
              </div>
            </div>
            {data.image ? (
              <img
                src={data?.image}
                alt="User"
                className="w-32 h-32 rounded-full border-red-500 border-2 shadow-md"
              />
            ) : (
              <div
                style={{ backgroundColor: data.color }}
                className="py-8 px-10 rounded-full border bg-gray-500"
              >
                <p className="text-2xl font-bold capitalize ">
                  {data?.name.charAt(0).toUpperCase()}
                </p>
              </div>
            )}
          </div>
          ):(
             <div className="flex justify-between items-center mb-4">
            <div>
              <div className="mt-4 flex items-center  gap-20">
               <div>
                 <p className="text-xs font-bold">Staff Name</p>
                <h2 className="text-lg font-bold">{data.name || 'N/A'}</h2>
               </div>
               <div>
                 <p className="text-xs font-bold">Role</p>
                <h2 className="text-lg font-bold">{data.userType || 'N/A'}</h2>
               </div>
              </div>
              <div className="flex items-center justify-between mt-4">
                <div className="mt-2 flex items-center justify-between gap-20">
                <div >
                    <div>
                    <p className="text-xs font-bold">Contact</p>
                    <DetailItem
                      icon={<MdLocalPhone className="text-red-600" />}
                      text={data.contact}
                    />
                  </div>
                  <div>
                      <p className="text-xs font-bold">Staff Id</p>
                    <DetailItem
                      icon={<MdMail className="text-red-600" />}
                      text={data.staffID}
                    />
                  </div>
                  
                </div>
                </div>
              </div>
            </div>
            {data.image ? (
              <img
                src={data?.image}
                alt="User"
                className="w-32 h-32 rounded-full border-red-500 border-2 shadow-md"
              />
            ) : (
              <div
                style={{ backgroundColor: data.color }}
                className="py-8 px-10 rounded-full border bg-gray-500"
              >
                <p className="text-2xl font-bold capitalize ">
                  {data?.name.charAt(0).toUpperCase()}
                </p>
              </div>
            )}
          </div>
          )
         }
        </div>
            <div className="mt-10">
                        <h3 className="text-lg font-bold mb-3">Request History</h3>

               <div className="flex-1 bg-gray-100 p-4 rounded-md shadow-md max-h-80 overflow-y-auto">
          {emerg.length > 0 ? (
            emerg.map((emergency, index) => (
              <EmergencyItem key={index} emergency={emergency} />
            ))
          ) : (
            <p className="text-gray-600">No requests logged.</p>
          )}
        </div>
            </div>
       
      </div>
    </div>
  );
};

const DetailItem = ({ icon, text }) => (
  <div className="flex items-center mt-2">
    {icon}
    <span className="ml-2 font-semibold text-gray-700">{text}</span>
  </div>
);

const EmergencyItem = ({ emergency }) => (
  <div className="flex items-center border-b justify-between border-gray-300 pb-4 mb-2">
    <div className="flex items-center">
     <div className="flex ">
       <MdOutlineHistory className="text-red-600" />
      <span className="ml-2 text-gray-700 text-xs">
        {new Date(emergency.createdAt).toLocaleString("en-US", {
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })}
      </span>
     </div>
    </div>
  <div>
      <span className="ml-2 text-xs  text-gray-700">
      {emergency.address}
    </span>
  </div>
  <div>
      <span className="ml-2 text-xs text-ellipsis line-clamp-1 text-gray-700">
      {emergency.status || "null"}
    </span>
  </div>
  </div>
);

export default GetUserDetails;
