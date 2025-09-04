import React, { useState } from 'react'
import UserList from '../components/UserList'
import Chatroom from '../components/Chatroom'
import Profile from '../components/Profile';

const Messages = () => {
  const [activeUser, setActiveUser] = useState(null); // State to hold the selected user
  const [lastMessage, setLastMessage] = useState(null)

  return (
    <div className='flex '>
    <UserList setActiveUser={setActiveUser} activeUser={activeUser}  lastMessage={lastMessage}  />
    <Chatroom activeUser={activeUser} setLastMessage={setLastMessage}  />
    
   
    </div>
  )
}

export default Messages