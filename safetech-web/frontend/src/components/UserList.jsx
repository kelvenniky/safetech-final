import React, { useEffect, useState } from "react";
import SummaryApi from "../common";
import { BsSearch } from "react-icons/bs";

const UserList = ({ setActiveUser, activeUser }) => {
  const [usersWithColors, setUsersWithColors] = useState([]);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [messageCount, setMessageCount] = useState([]);
  const [lastMessages, setLastMessages] = useState([]);

  // Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(SummaryApi.getMessUsers.url, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        const usersWithColor = data.map((user) => ({
          ...user,
          color: getRandomColor(),
        }));
        setUsersWithColors(usersWithColor);
      } catch (err) {
        setError("Error fetching users: " + err.message);
        console.error(err);
      }
    };

    fetchUsers();
  }, []);

  // Fetch message counts
  useEffect(() => {
    const fetchMessageCount = async () => {
      try {
        const response = await fetch(SummaryApi.MessageCount.url);
        const dataResponse = await response.json();
        setMessageCount(dataResponse?.data || []);

      } catch (error) {
        console.error("Error fetching message counts:", error);
      }
    };

    fetchMessageCount();
  }, []);


  

  // Fetch last messages
  useEffect(() => {
    const fetchLastMessage = async () => {
      try {
        const response = await fetch(SummaryApi.LastMessage.url);
        const dataResponse = await response.json();
        setLastMessages(dataResponse?.data || []);
      } catch (error) {
        console.error("Error fetching last messages:", error);
      }
    };

    fetchLastMessage();
  }, []);

  // Function to generate a random color
  const getRandomColor = () => {
    const shadesOfGray = [
      "#808080",
      "#D3D3D3",
      "#A9A9A9",
      "#696969",
      "#DCDCDC",
    ];
    return shadesOfGray[Math.floor(Math.random() * shadesOfGray.length)];
  };

  // Sort users based on the last message timestamp and unread count
  const sortedUsers = usersWithColors
    .map((user) => {
      const userMessageCount = messageCount.find(
        (count) => count.userId === user._id
      );
      const lastUserMessage = lastMessages.find(
        (lastMsg) => lastMsg.userId === user._id
      );

      const unreadCount = userMessageCount ? userMessageCount.unreadCount : 0; // Default to 0 if not found

      return {
        ...user,
        unreadCount,
        lastMessageTimestamp: lastUserMessage
          ? new Date(lastUserMessage.timestamp).getTime() // Convert to Unix timestamp in milliseconds
          : null, // Default to null if no last message
      };
    })
    .sort((a, b) => {
      const aTimestamp = a.lastMessageTimestamp !== null ? a.lastMessageTimestamp : 0; // Use 0 if null
      const bTimestamp = b.lastMessageTimestamp !== null ? b.lastMessageTimestamp : 0; // Use 0 if null
      
      // First sort by last message timestamp, then by unread count
      if (bTimestamp !== aTimestamp) {
        return bTimestamp - aTimestamp; // Sort in descending order
      }
      return b.unreadCount - a.unreadCount; // Sort by unread count if timestamps are equal
    });

  // Filter users based on the search query
  const filteredUsers = sortedUsers.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Calculate total unread count


  return (
    <div className="w-1/2 h-screen overflow-scroll pt-4 border-r">
      <div className="border-b w-full flex justify-center border-gray-300 pb-3 px-10">
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Search Chats"
            className="bg-slate-200 py-3 outline-red-500 w-full shadow-sm rounded-2xl px-12"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="absolute left-4 top-0 bottom-0">
            <BsSearch className="text-red-600 text-xl" />
          </button>
        </div>
      </div>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div>
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => {
            const userMessageCount = messageCount.find(
              (count) => count.userId === user._id
            );
            const lastUserMessage = lastMessages.find(
              (lastMsg) => lastMsg.userId === user._id
            );

            const unreadCount = userMessageCount
              ? userMessageCount.unreadCount
              : 0; // Default to 0 if not found

            return (
              <div
                key={user._id}
                className={`flex border-gray-200 border ml-4 shadow-sm mr-3 m-1 pl-6 rounded-lg px-6 hover:bg-slate-200 justify-between py-4 cursor-pointer ${activeUser?._id === user?._id ? "bg-red-50" : ''}`}
                onClick={() => setActiveUser(user)}
              >
                <div className="flex w-full px-4 justify-between">
                  <div className="flex gap-4">
                
                      {
                        user.image ? (
                            <img src={user?.image} alt=""  className="w-16 h-16 rounded-full border-red-500 border-2 shadow-md"  />
                        ):(
                              <div
                      style={{ backgroundColor: user.color }}
                      className="py-4 px-6 rounded-full"
                    >
                           <p className="text-md font-bold capitalize text-white">
                        {user?.name.charAt(0).toUpperCase()}
                      </p>
                          </div>
                        )
                      }
                     
                

                    <div>
                      <p className="text-md font-bold capitalize">{user.name}</p>
                      {lastUserMessage ? (
                        <div>
                          <p className="text-sm text-gray-400">
                            {lastUserMessage.lastMessage
                              ? lastUserMessage.lastMessage
                              : "No messages yet"}
                          </p>
                        </div>
                      ) : (
                        <p className="text-sm">No messages yet</p>
                      )}
                    </div>
                  </div>

                  <div className="grid items-center justify-center">
                    <div>
                      <p className="text-xs text-gray-400">
                        {lastUserMessage?.timeStamp !== null
                          ? new Date(lastUserMessage?.timeStamp).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                              hour12: true, // This option adds AM/PM
                            })
                          : ""}
                      </p>
                    </div>
                    <div className="rounded-full">
                      {unreadCount > 0 ? (
                        <span className="bg-red-400 bg-gradient-to-r from-red-500 to-gray-200 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-in-out p-1 px-2 text-xs rounded-full font-semibold">
                          {unreadCount}
                        </span>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="p-5">No users found.</p>
        )}
      </div>
    </div>
  );
};

export default UserList;