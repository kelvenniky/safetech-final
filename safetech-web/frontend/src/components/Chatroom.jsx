import React, { useContext, useEffect, useRef, useState } from "react";
import female from "../assets/female.jpeg";
import { FiPaperclip, FiSend } from "react-icons/fi";
import { BsChatDots, BsEmojiSmile, BsPersonFillGear } from "react-icons/bs";
import SummaryApi from "../common";
import { useSelector } from "react-redux";
import { StoreContext } from "../context/StoreContext";
import { IoIosSend, IoMdCheckmark, IoMdMenu } from "react-icons/io";
import { IoClose, IoPersonOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import { MdContacts, MdLocalPhone, MdLocationPin } from "react-icons/md";
import { TbMessageFilled } from "react-icons/tb";
import { FaRegSmile } from "react-icons/fa";
import data from '@emoji-mart/data';
import Picker from '@emoji-mart/react';

const Chatroom = ({ activeUser, setLastMessage }) => {
  const user = useSelector((state) => state?.user?.user);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState(""); // State for the message input
  const [error, setError] = useState(null);
  const { token, userDetails, userId } = useContext(StoreContext);
  const [menuDisplay, setMenuDisplay] = useState(false);
  const endOfMessagesRef = useRef(null);
  const [showPicker, setShowPicker] = useState(false);

  const addEmoji = (emoji) => {
    setMessage((prevMessage) => prevMessage + emoji.native); // Append emoji to message
    setShowPicker(false); // Close the emoji picker
  };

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
      console.log("data", message, token, senderId, receiverId);
      try {
        // Send the message to the database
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

  useEffect(() => {
    // Scroll to the last message when messages change
    if (endOfMessagesRef.current) {
      endOfMessagesRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  return (
    <div className="max-h-screen h-screen w-full border-r">
      {activeUser ? (
        <div className="flex flex-col h-full">
          <div className="mt-4 flex justify-between items-center px-6 border-b pb-3 pl-3">
            <div className="flex items-center gap-2">
              {
                     activeUser?.image ? (
                            <img src={activeUser?.image} alt=""  className="w-16 h-16 rounded-full border-red-500 border-2 shadow-md"  />
                        ):(
                           <div className="border-gray-500 py-4 px-6 bg-gray-300 border rounded-xl">

                
                <p>{activeUser?.name.charAt(0).toUpperCase()}</p>
              </div>
                        )
              }
             
              <div>
                <p className="text-md font-bold capitalize">
                  {activeUser.name}
                </p>
                <p className="text-xs text-gray-500">Online</p>
              </div>
            </div>
            <div
              className="text-3xl cursor-pointer relative ml-4 flex justify-center"
              onClick={() => setMenuDisplay((prev) => !prev)}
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
                  <div key={msg._id} className="flex flex-col">
                    {/* Date Separator */}
                    {index === 0 ||
                    formatDate(msg.timeStamp) !==
                      formatDate(messages[index - 1].timeStamp) ? (
                      <div className="text-center my-2 text-gray-500">
                        <span className="bg-white shadow-sm px-2 py-2 rounded-xl">
                          {formatDate(msg.timeStamp)}
                        </span>
                      </div>
                    ) : null}
                    <div
                      className="shadow-md"
                      style={{
                        backgroundColor:
                          msg?.receiverId === userId ? "white" : "#DCF8C6",
                        padding: "10px",
                        margin: "10px",
                        borderRadius: "7px",
                        maxWidth: "60%",
                        alignSelf:
                          msg?.receiverId === userId
                            ? "flex-start"
                            : "flex-end",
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
            <div ref={endOfMessagesRef} />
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
              className="w-full p-4 px-14 border rounded-xl outline-none"
            />
            <div className="flex items-center">
              <button
                className="absolute left-20 top-[40px] flex items-center"
                onClick={() => setShowPicker((prev) => !prev)}
                type="button" // Prevent form submission
              >
                {showPicker ? (
                  <IoClose className="text-gray-400" size={20} />
                ) : (
                  <FaRegSmile className="text-gray-400 mr-1" size={20} />
                )}
              </button>
              {showPicker && (
                <div className="absolute left-4 bottom-[85px] z-10">
                  <Picker data={data} onEmojiSelect={addEmoji} />
                </div>
              )}
              <button
                type="submit"
                className="absolute bg-red-600 rounded-full hover:bg-red-500 p-2 right-10 top-[30px]"
              >
                <IoIosSend className="text-white text-xl" />
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-screen ">
          <div className="mt-4 flex items-center justify-center gap-3 pb-3 w-full max-w-md">
            <div className="grid justify-center items-center">
              <div className="mx-auto">
                <img
                  src={female}
                  alt="User Avatar"
                  className="h-16 w-16 flex rounded-full border-2 border-red-500 shadow-lg"
                />
              </div>
              <div className="">
                <p className="text-lg font-semibold text-gray-800">Select a user to chat</p>
                <p className="text-sm text-center text-gray-500">No user selected</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 items-center mt-24">
            <p className="text-6xl font-bold text-red-600">SafeTech</p>
            <p className="text-xl text-gray-600 text-center">
              Click on a user to start a conversation...
            </p>
            <TbMessageFilled className="text-red-600 text-6xl animate-bounce" />
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatroom;