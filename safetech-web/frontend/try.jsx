import React, { useContext, useEffect, useState } from "react";
import female from "../assets/female.jpeg";
import { FiPaperclip, FiSend } from "react-icons/fi";
import { BsChatDots, BsPersonFillGear } from "react-icons/bs";
import SummaryApi from "../common";
import { useSelector } from "react-redux";
import { StoreContext } from "../context/StoreContext";
import { IoMdCheckmark, IoMdMenu } from "react-icons/io";
import { IoPersonOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import { MdContacts, MdLocalPhone, MdLocationPin } from "react-icons/md";

const Chatroom = ({ activeUser, setLastMessage }) => {
  const user = useSelector((state) => state?.user?.user);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState(""); // State for the message input
  const [error, setError] = useState(null);
  const { token, userDetails, userId } = useContext(StoreContext);
  const [menuDisplay, setMenuDisplay] = useState(false);

  useEffect(() => {
    const fetchUserMessages = async () => {
      const senderId = userId;
      const receiverId = activeUser?._id;

      if (token && senderId && receiverId) {
        try {
          const response = await fetch(
            `${SummaryApi.UserMessages.url}?senderId=${senderId}&receiverId=${receiverId}`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          if (!response.ok) {
            throw new Error("Failed to fetch messages");
          }

          const dataResponse = await response.json();
          setMessages(dataResponse || []);
        } catch (error) {
          setError(error);
          console.error("Error fetching user messages:", error);
        }
      }
    };

    fetchUserMessages();
  }, [activeUser, user]);

  const sendMessage = async (e) => {
    e.preventDefault(); // Prevent the default form submission

    const senderId = userDetails?._id; // Use userDetails from context
    const receiverId = activeUser?._id;

    if (message && token && senderId && receiverId) {
      try {
        const response = await fetch(
          `${SummaryApi.SendMessage.url}/${receiverId}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ senderId, receiverId, message }),
          }
        );

        if (!response.ok) {
          throw new Error("Failed to send message");
        }

        const dataResponse = await response.json();
        setMessages((prevMessages) => [
          ...prevMessages,
          dataResponse.newMessage,
        ]); // Update message list
        setMessage(""); // Clear the input field
      } catch (error) {
        console.log("Error sending message:", error);
      }
    }
  };

  const formatDate = (timestamp) => {
    const messageDate = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    if (messageDate.toDateString() === today.toDateString()) {
      return "Today";
    } else if (messageDate.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return messageDate.toLocaleDateString(); // Format as per local settings
    }
  };

  if (error) {
    return <div>Error loading messages: {error.message}</div>;
  }

  return (
    <div className="max-h-screen h-screen w-full border-r">
      {activeUser ? (
        <div className="flex flex-col h-full">
          <div className="mt-4 flex justify-between items-center px-6 border-b pb-3 pl-3">
            <div className="flex items-center gap-2">
              <div className="border-gray-500 py-4 px-6 bg-gray-300 border rounded-xl">
                <p>{activeUser?.name.charAt(0).toUpperCase()}</p>
              </div>
              <div>
                <p className="text-md font-bold capitalize">
                  {activeUser.name}
                </p>
                <p className="text-xs text-gray-500">Online</p>
              </div>
            </div>
            <div
              className="text-3xl cursor-pointer relative ml-4 flex justify-center"
              onClick={() => setMenuDisplay((preve) => !preve)}
            >
              <IoMdMenu />
              {menuDisplay && (
                <div className="absolute bg-white bottom-0 top-11 right-1 h-fit p-2 shadow-lg rounded">
                  <nav className="grid">
                    <div className="whitespace-nowrap gap-2 flex items-center hover:bg-slate-100 p-2 ">
                      <MdLocalPhone size={20} />
                      <p className="text-sm">{activeUser.contact || "N/A"}</p>
                    </div>
                    <div className="whitespace-nowrap gap-2 flex items-center hover:bg-slate-100 p-2 ">
                      <MdLocationPin size={20} />
                      <p className="text-sm">{activeUser.HNO || "N/A"}</p>
                    </div>
                    <div className="whitespace-nowrap gap-2 flex items-center hover:bg-slate-100 p-2 ">
                      <BsPersonFillGear size={20} />
                      <p className="text-sm">{activeUser.gender || "N/A"}</p>
                    </div>
                  </nav>
                </div>
              )}
            </div>
          </div>
          <div className="flex-1 overflow-scroll bg-gray-100 p-4">
            <ul className="flex flex-col">
              {messages.length > 0 ? (
                messages.map((msg, index) => (
                  <div key={msg._id}>
                    {/* Date Separator */}
                    {index === 0 || formatDate(msg.timeStamp) !== formatDate(messages[index - 1].timeStamp) ? (
                      <div className="text-center my-2 text-gray-500">{formatDate(msg.timeStamp)}</div>
                    ) : null}

                    <div
                      className="shadow-md"
                      style={{
                        backgroundColor: msg?.receiverId === userId ? "white" : "#DCF8C6",
                        padding: "10px",
                        margin: "10px",
                        borderRadius: "7px",
                        maxWidth: "60%",
                        alignSelf: msg?.receiverId === userId ? "flex-start" : "flex-end",
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <p
                          style={{
                            fontSize: "15px",
                            fontWeight: "500",
                            textAlign: "left",
                          }}
                        >
                          {msg.message}
                        </p>
                        <p
                          style={{
                            textAlign: "right",
                            fontSize: "9px",
                            color: "gray",
                            marginTop: "7px",
                          }}
                        >
                          {new Date(msg.timeStamp).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                        <p className="mt-2">
                          <IoMdCheckmark size={15} className="text-gray-400" />
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <li>No messages yet.</li>
              )}
            </ul>
          </div>
          <form
            className="pl-4 px-3 flex items-center gap-4 relative py-5 border-t"
            onSubmit={sendMessage}
          >
            <FiPaperclip className="text-gray-400" size={24} />

            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              className="w-full p-4 border rounded-xl outline-none"
            />
            <button type="submit" className="absolute right-10 top-[40px]">
              <FiSend className="text-red-600 text-xl" />
            </button>
          </form>
        </div>
      ) : (
        <div>
          <div className="mt-4 flex items-center gap-2 border-b pb-3 pl-3">
            <img
              src={female}
              alt="User Avatar"
              className="h-10 w-10 rounded-full"
            />
            <div>
              <p className="text-md font-bold">Select a user to chat</p>
              <p className="text-xs text-gray-500">No user selected</p>
            </div>
          </div>
          <div className="flex flex-col gap-2 items-center mt-44 justify-center">
            <p className="text-5xl text-red-500">EmergenZ</p>
            <p className="text-2xl text-gray-400">
              Click on a user to start a conversation...
            </p>
            <BsChatDots className="text-red-500 text-5xl" />
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatroom;