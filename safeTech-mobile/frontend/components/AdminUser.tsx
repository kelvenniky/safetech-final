import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { Link, useNavigation } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import API_BASE_URL from "@/common/ApiUrl";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import axios from "axios";

interface UserProps {
  item: {
    _id: string;
    name: string;
    email: string;
  };
}

interface LastMessage{
  message: string
}




const User: React.FC<UserProps> = ({ item }) => {
  const currentTime = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const [messages, setMessages] = useState([]);
  const [lastMessage, setLastMessage] = useState<LastMessage | null>(null);
  const navigation = useNavigation();
  const [count, setCount] = useState('')

  const fetchMessages = async () => {
    try {
      const userId = await AsyncStorage.getItem("userId");
      if (!userId) {
        console.log("no userId");
        return;
      }

      const senderId = userId;
      const receiverId = item._id;

      const response = await fetch(
        `${API_BASE_URL}/fetch-messages/${senderId}/${receiverId}`
      );
      const data = await response.json();

      if (response.ok) {
        setMessages(data);

      } else {
        console.log("Error showing messages");
      }
    } catch (error) {
      console.log("Error fetching messages", error);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      setLastMessage(messages[messages.length - 1]);
    }
  });


  const fetchUnreadCount = async () => {
  const token = await AsyncStorage.getItem("token");
    const userId = await AsyncStorage.getItem("userId");


  try {
    const response = await axios.get(`http://172.20.10.4:5001/countUnreadMessages/${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.data.status === "ok") {
      console.log("Unread count:", response.data.data);
      setCount(response.data.data?.unreadCount)
      return response.data.data; // Return the unread count data
    } else {
      console.error("Error fetching unread count:", response.data.data);
    }
  } catch (error) {
    console.error("Error fetching unread count:", error);
  }
};

useEffect(()=>{
  fetchUnreadCount()
},[])


  return (
    <>
<Link
  href={{
    pathname: "/Chatroom",
    params: { name: item?.name, receiverId: item?._id },
  }}
  asChild
  className="relative"
>
  <TouchableOpacity className="border w-1/2 mx-auto border-red-500 flex bg-red-50 justify-center items-center rounded-xl gap-2 p-4 ">
      <Ionicons name="chatbubble-ellipses-outline" size={38} color="#ef4444" />
    <Text className="text-lg font-semibold">Chat</Text>
     
    
 
 
  </TouchableOpacity>
</Link>
       {
        count > "0" ?(
           <View style={{ position: 'absolute', right:35, bottom: 68, backgroundColor: '#ef4444', borderRadius: '100%', width: 24, height: 24, justifyContent: 'center', alignItems: 'center' }}>

                  <Text className="text-white text-sm font-bold">{count}</Text>
                    </View>


        ):(
                 ""

        )
       }
       
  </>
  );
};

const styles = StyleSheet.create({
 
});

export default User;
function setCount(unreadCount: any) {
  throw new Error("Function not implemented.");
}

