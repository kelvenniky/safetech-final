import React, { useContext, useState } from "react";
import { BsThreeDots } from "react-icons/bs";
import { FaAngleUp, FaHeart } from "react-icons/fa";
import { IoIosAddCircle, IoMdCall } from "react-icons/io";
import { IoPeopleSharp } from "react-icons/io5";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Calendar from "react-calendar"; // Import the Calendar component
import "react-calendar/dist/Calendar.css";
import { useEffect } from "react";
import SummaryApi from "../common";
import { HiStatusOnline } from "react-icons/hi";
import { TbCloudOff } from "react-icons/tb";
import { IoChatbubbleEllipsesSharp } from "react-icons/io5";
import MyBarChart from "../components/Charts";
import moment from "moment";
import MyComponent from "../components/Charts";
import { StoreContext } from "../context/StoreContext";
import { MdDataSaverOff, MdOutlineNetworkWifi3Bar } from "react-icons/md";
import Header from "../components/Header";
import { TextGenerateEffect } from "../components/ui/TextGenerateEffect";
import { AnimatedTooltip } from "../components/ui/AnimatedToolTip";
import { BackgroundGradient } from "../components/ui/BackgroundGradient"



const Overview = () => {
  const [date, setDate] = useState(new Date());
  const [medics, setMedics] = useState([]);
  const [allEmergencies, setAllEmergencies] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const { userDetails } = useContext(StoreContext);



  const navigate = useNavigate();

  const handleNavigateToAllUsers = () => {
    navigate("/users");
  };

  const handleNavigateToEmergency = () => {
    navigate("/actions");
  };

  const fetchAllMedics = async () => {
    const response = await fetch(SummaryApi.AllMedics.url);
    const dataResponse = await response.json();
    setMedics(dataResponse?.data || []);
  };

  useEffect(() => {
    fetchAllMedics();
  }, []);

  const TotalMedics = medics.length;

  const fetchAllEmergencies = async () => {
    const response = await fetch(SummaryApi.AllEmergencies.url);
    const dataResponse = await response.json();
    setAllEmergencies(dataResponse?.data || []);
    console.log(allEmergencies);
  };

  useEffect(() => {
    fetchAllEmergencies();
  }, []);

  const TotalEmerg = allEmergencies.length;
  const today = new Date();
today.setHours(0, 0, 0, 0); // Set the time to the start of today

const liveEmergencies = allEmergencies.filter((emerg) => {
  return emerg.status === "hospital" 
});

  const fetchAllUsers = async () => {
    const response = await fetch(SummaryApi.AllUsers.url);
    const dataResponse = await response.json();
    setAllUsers(dataResponse?.data || []);
    setFilteredUsers(dataResponse?.data || []); // Initialize filtered users
  };

  useEffect(() => {
    fetchAllUsers();
  }, []);

  const users = allUsers.filter((user) => user.userType === "user");
  const TotalUsers = users.length;

  const people = [
  {
    id: 1,
    name: "John Doe",
    designation: "Software Engineer",
    image:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3387&q=80",
  },
  {
    id: 2,
    name: "Robert Johnson",
    designation: "Product Manager",
    image:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 3,
    name: "Jane Smith",
    designation: "Data Scientist",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 4,
    name: "Emily Davis",
    designation: "UX Designer",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGF2YXRhcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 5,
    name: "Tyler Durden",
    designation: "Soap Developer",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3540&q=80",
  },
  {
    id: 6,
    name: "Dora",
    designation: "The Explorer",
    image:
      "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3534&q=80",
  },
];
 


  return (
  <div >
    <Header/>
      <div className="ml-4 pr-4 h-screen overflow-y-scroll  ">
      <div className="mt-4 border-b border-gray-400 shadow-md  pb-10 flex gap-4">
        <div
          className="bg-white w-1/4 min-h-16 px-2 flex items-center justify-between  shadow-lg shadow-slate-400 rounded-md border-r-4 border-red-600 cursor-pointer hover:transition-all hover:scale-105  "
          onClick={handleNavigateToEmergency}
        >
          <p className="pl-4 pt-4 text-md text-gray-500">Emergency</p>
          <div className="mt-4 pl-4 flex  ">
          
            <p className="text-lg font-bold">{TotalEmerg}</p>
          </div>
        </div>
        <div className="bg-white w-1/4 min-h-16 flex items-center justify-between px-2 shadow-lg shadow-slate-400 rounded-md border-r-4 border-red-600 cursor-pointer hover:transition-all hover:scale-105 ">
          <p className="pl-4 pt-4 text-md text-gray-500">Call Logs</p>
          <div className="mt-4 pl-4 flex  ">
          
            <p className="text-lg font-bold">19</p>
          </div>
        </div>
        <div
          className="bg-white w-1/4  min-h-16 flex items-center justify-between px-2 shadow-lg shadow-slate-400 rounded-md border-r-4 border-red-600 cursor-pointer hover:transition-all hover:scale-105 "
          onClick={handleNavigateToAllUsers}
        >
          <p className="pl-4 pt-4 text-md text-gray-500">All Users</p>
          <div className="mt-4 pl-4 flex  ">
          
            <p className="text-lg font-bold">{TotalUsers}</p>
          </div>
        </div>
        <div className="bg-white w-1/4 min-h-16  flex items-center justify-between px-2 shadow-lg shadow-slate-400 rounded-md border-r-4 border-red-600 cursor-pointer hover:transition-all hover:scale-105 ">
          <p className="pl-4 pt-4 text-md text-gray-500">All Conversations</p>
          <div className="mt-4 pl-4 flex  ">
          
            <p className="text-lg font-bold">19</p>
          </div>
        </div>
      </div>
    <div className="flex items-center justify-center mt-4 gap-6">
      <div className=""><p className="text-red-500 font-bold text-xl">Security Staff Online</p></div>
       <div className="flex flex-row  ">
      <AnimatedTooltip items={people} />
    </div>
    </div>

      <div className=" flex mt-10 gap-6 items-center justify-center">
        <BackgroundGradient className=" w-full h-full  rounded-[22px] max-w-md p-4  bg-white ">
                  <div className=" bg-white  gap-2 grid  rounded-lg  ">

        <p>Recent Emergencies</p>
          {allEmergencies
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 6)
            .map((emerg) => {
              return (
                <div
                  key={emerg._id}
                  className=" gap-2 border    px-4   py-2 rounded-lg border-green-400"
                >
                  <div className="flex justify-between items-center">
                    <p className="text-sm">{emerg.userName}</p>
                    <p className="line-clamp-1 text-ellipsis text-xs animate-pulse  capitalize text-red-500">
                      {emerg.status}
                    </p>
                    <p className="font-bold text-red-600 text-xs">
                      {moment(emerg?.createdAt).fromNow()}
                    </p>
                  </div>

                  <p className="line-clamp-1 text-ellipsis text-xs">
                    {emerg.address}
                  </p>
                </div>
              );
            })}
                            </div>

      </BackgroundGradient>
       <BackgroundGradient className=" w-full h-full  rounded-[22px] max-w-md p-4  bg-white ">
        
                  <div className=" bg-white  gap-2 grid  rounded-lg  ">

        <p>Recent Emergencies</p>
          {allEmergencies
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 6)
            .map((emerg) => {
              return (
                <div
                  key={emerg._id}
                  className=" gap-2 border    px-4   py-2 rounded-lg border-green-400"
                >
                  <div className="flex justify-between items-center">
                    <p className="text-sm">{emerg.userName}</p>
                    <p className="line-clamp-1 text-ellipsis text-xs animate-pulse  capitalize text-red-500">
                      {emerg.status}
                    </p>
                    <p className="font-bold text-red-600 text-xs">
                      {moment(emerg?.createdAt).fromNow()}
                    </p>
                  </div>

                  <p className="line-clamp-1 text-ellipsis text-xs">
                    {emerg.address}
                  </p>
                </div>
              );
            })}
                            </div>

      </BackgroundGradient>
      <BackgroundGradient className=" w-full h-full  rounded-[22px] max-w-md p-4  bg-white ">
         <div className=" bg-white p-2 gap-2 grid   rounded-lg">
          <div className="grid gap-2 ">
            {medics.slice(0,4).map((medic) => {
              return (
                <div
                  key={medic._id}
                  className=" gap-2 border  flex items-center  justify-between px-4   py-3 rounded-lg border-green-400"
                >
                  <div className="flex items-center ">
                    <p>{medic.name} - </p>
                    <p className="text-sm"> {medic.contact || "none"} / </p>
                    <p className="text-sm"> {medic.email}</p>
                  </div>
                  <IoChatbubbleEllipsesSharp
                    className="text-red-600"
                    size={25}
                  />
                </div>
              );
            })}
          </div>
        </div>
        <div className="p-4  bg-white  rounded-lg border-none">
          <div className="flex items-center justify-between mt-4">
            <div>
              <p>All Emergencies</p>
              <p className="text-sm text-gray-500">
                Total number of emergencies recieved all time
              </p>
            </div>
            <p className=" border-2 border-red-500 rounded-full  px-4 py-2">
              {TotalEmerg}
            </p>
          </div>
          <div className="flex items-center justify-between mt-4">
            <div>
              <p>All Users</p>
              <p className="text-sm text-gray-500">
                Total number of users excluding medics{" "}
              </p>
            </div>
            <p className=" border-2 border-yellow-500 rounded-full px-4 py-2">
              {TotalUsers}
            </p>
          </div>
       
         
        </div>

      </BackgroundGradient>
      </div>
{/*       
      <div className="mt-5 w-full flex justify-between gap-2 ">
        <div className="w-1/3 bg-white p-4 gap-2 grid shadow-lg rounded-lg  shadow-slate-400">
          <p>Recent Emergencies</p>
          {allEmergencies
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 3)
            .map((emerg) => {
              return (
                <div
                  key={emerg._id}
                  className=" gap-2 border    px-4   py-2 rounded-lg border-green-400"
                >
                  <div className="flex justify-between items-center">
                    <p className="text-sm">{emerg.userName}</p>
                    <p className="line-clamp-1 text-ellipsis text-xs animate-pulse  capitalize text-red-500">
                      {emerg.status}
                    </p>
                    <p className="font-bold text-red-600 text-xs">
                      {moment(emerg?.createdAt).fromNow()}
                    </p>
                  </div>

                  <p className="line-clamp-1 text-ellipsis text-xs">
                    {emerg.address}
                  </p>
                </div>
              );
            })}
        </div>
        <div className="w-1/3 bg-white p-4 gap-2 shadow-lg rounded-lg  shadow-slate-400">
          <p>Live Emergencies</p>
          {liveEmergencies.length > 0 ? (
            liveEmergencies.slice(0, 3).map((emerg) => (
              <Link
                to={`/emergency/${emerg._id}`}
                key={emerg._id}
              >
                <div                 className="gap-2 border mt-2 px-4 py-2 rounded-lg border-green-400"
>
                  <div className="flex justify-between items-center">
                  <p className="text-sm">{emerg.userName}</p>
                  <p className="font-bold text-red-600 text-xs">
                    {moment(emerg?.createdAt).fromNow()}
                  </p>
                </div>
                <p className="line-clamp-1 text-ellipsis text-xs">
                  {emerg.address}
                </p>
                </div>
              </Link>
            ))
          ) : (
            <p className="p-4 text-red-500 text-center">
              No live emergencies yet
            </p>
          )}
        </div>
        <div className="w-1/3 bg-white p-4 gap-2 grid   rounded-lg shadow-slate-400 shadow-lg ">
          <p>All Medics</p>
          <div className="grid gap-2 ">
            {medics.map((medic) => {
              return (
                <div
                  key={medic._id}
                  className=" gap-2 border  flex items-center  justify-between px-4   py-3 rounded-lg border-green-400"
                >
                  <div className="flex items-center ">
                    <p>{medic.name} - </p>
                    <p className="text-sm"> {medic.contact || "none"} / </p>
                    <p className="text-sm"> {medic.email}</p>
                  </div>
                  <IoChatbubbleEllipsesSharp
                    className="text-red-600"
                    size={25}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="mt-5 w-full flex justify-between  ">
        <div className="bg-white p-2  rounded-lg shadow-slate-400 shadow-lg ">
          <p className="text-sm text-center">All Emergency Distribution</p>
          <MyComponent />
        </div>
        <Calendar className="shadow-lg rounded-lg bg-white border-none shadow-slate-400 react-calendar__tile react-calendar  " />

        <div className="p-4 w-1/3 bg-white shadow-lg rounded-lg border-none shadow-slate-400">
          <p>Statistics</p>
          <div className="flex items-center justify-between mt-4">
            <div>
              <p>All Emergencies</p>
              <p className="text-sm text-gray-500">
                Total number of emergencies recieved all time
              </p>
            </div>
            <p className=" border-2 border-red-500 rounded-full  px-4 py-2">
              {TotalEmerg}
            </p>
          </div>
          <div className="flex items-center justify-between mt-4">
            <div>
              <p>All Users</p>
              <p className="text-sm text-gray-500">
                Total number of users excluding medics{" "}
              </p>
            </div>
            <p className=" border-2 border-yellow-500 rounded-full px-4 py-2">
              {TotalUsers}
            </p>
          </div>
          <div className="flex items-center justify-between mt-4">
            <div>
              <p>All Paramedics</p>
              <p className="text-sm text-gray-500">
                Total number of Paramedics{" "}
              </p>
            </div>
            <p className=" border-2 border-green-500 rounded-full px-4 py-2">
              {TotalMedics}
            </p>
          </div>
          <div className="flex items-center justify-between mt-4">
            <div>
              <p>All Calls</p>
              <p className="text-sm text-gray-500">
                All of the calls you have recieved{" "}
              </p>
            </div>
            <p className=" border-2 border-blue-500 rounded-full px-4 py-2">
              70
            </p>
          </div>
        </div>
      </div> */}

    </div>
  </div>
  );
};

export default Overview;

//AIzaSyBnrPY55paK-NdlnZyVqIHrRcqNxH3Ap2o
