import { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";
import SummaryApi from "../common";
import { StoreContext } from "./StoreContext";

export const MessageCountContext = createContext();

export const MessageCountProvider = ({ children }) => {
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
  const totalUnreadCount = messageCount.reduce((total, userMessageCount) => {
    return total + (userMessageCount.unreadCount || 0); // Default to 0 if not found
  }, 0);
  console.log("total",totalUnreadCount)

    const value = {
      totalUnreadCount
    };

    return (
        <MessageCountContext.Provider value={value}>
            {children}
        </MessageCountContext.Provider>
    );
};
export const useMessageCount = () => {
  return useContext(MessageCountContext);
};