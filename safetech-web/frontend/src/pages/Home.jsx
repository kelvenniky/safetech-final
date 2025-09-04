import React, { useContext, useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate, useNavigation } from 'react-router-dom';
import { HiDocumentReport, HiOutlineViewList } from 'react-icons/hi';
import { TbLayoutDashboardFilled, TbMessageFilled } from 'react-icons/tb';
import { MdOutlineDashboardCustomize, MdOutlineMessage, MdOutlinePendingActions } from 'react-icons/md';
import { VscAccount } from "react-icons/vsc";
import { GoPerson } from 'react-icons/go';
import { IoSettingsOutline } from 'react-icons/io5';
import { SiGooglemaps, SiImessage } from 'react-icons/si';
import Header from '../components/Header';
import { useDispatch, useSelector } from 'react-redux';
import admin from '../assets/admin.gif'
import amb from '../assets/ambulance.png'
import { StoreContext } from '../context/StoreContext';
import SummaryApi from '../common';
import { CiCircleList } from 'react-icons/ci';


const Home = () => {

    const user = useSelector(state => state?.user?.user)
    const [chat, setChat] = useState(false)
    const {token} = useContext(StoreContext)

    const [activeIcon, setActiveIcon] = useState(null);
    const location = useLocation();

    const handleClick = (icon) => {
        setActiveIcon(icon);
    };

    useEffect(() => {
        // Set chat to true if on the messages page
        if (location.pathname === '/messages') {
            setChat(true);
        } else {
            setChat(false); // Reset chat when leaving messages page
        }
    }, [location.pathname]); // Run effect when pathname changes

    // Mapping of paths to page names
    const pageNames = {
        '/overview': 'Overview',
        '/actions': 'Actions',
        '/messages': 'Messages',
        '/users': 'All Users',
        '/maps': 'Maps',
        '/reports': 'Reports',
        '/settings': 'Settings',
    };

    // Get current page name based on the location
    const currentPageName = pageNames[location.pathname] || 'Home';

    if(currentPageName ==='messages'){
        setChat(true)
    }

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout= async()=>{
    const  fetchData = await fetch(SummaryApi.logout_user.url,{
      method:SummaryApi.logout_user.method,
      credentials:"include"
    })
    const data = await fetchData.json()
    if(data.success){
      navigate('/login')
      toast.success(data.message)
      dispatch(setUserDetails(null))
      setToken('')
    }
    if(data.error){
      toast.error(data.message)
    }
}



    return (
       <>
            <div className='md:flex hidden'>
            <aside className='bg-red-500 h-screen px-4   shadow-md shadow-slate-300  flex flex-col justify-between  '>
    
    <div className='mt-10 grid'>
        <Link to={'/overview'} className='flex p-2 rounded-xl justify-center items-center gap-5 mb-5' onClick={() => handleClick('overview')} style={{ fontSize: 25, backgroundColor:activeIcon === 'overview' ? 'white' : ''}}>
            <MdOutlineDashboardCustomize className='' style={{ fontSize: 25 ,    color: activeIcon === 'overview' ? 'red' : 'white' }} />
        </Link>
         <Link to={'/messages'}className='flex p-2 rounded-xl justify-center items-center gap-5 mb-5' onClick={() =>{ handleClick('messages') , setChat(true)}} style={{ fontSize: 25, backgroundColor:activeIcon === 'messages' ? 'white' : ''}}>
            <TbMessageFilled style={{ fontSize: 25, color: activeIcon === 'messages' ? '#ef4444' : 'white' }} />
        </Link>
        <Link to={'/actions'}className='flex p-2 rounded-xl justify-center items-center gap-5 mb-5' onClick={() => handleClick('actions')} style={{ fontSize: 25, backgroundColor:activeIcon === 'actions' ? 'white' : ''}}>
            <CiCircleList style={{ fontSize: 25, color: activeIcon === 'actions' ? '#ef4444' : 'white' }} />
        </Link>
        <Link to={'/users'}className='flex p-2 rounded-xl justify-center items-center gap-5 mb-5' onClick={() => handleClick('users') } style={{ fontSize: 25, backgroundColor:activeIcon === 'users' ? 'white' : ''}}>
            <GoPerson style={{ fontSize: 25, color: activeIcon === 'users' ? '#ef4444' : 'white' }} />
        </Link>
        <Link to={'/maps'}className='flex p-2 rounded-xl justify-center items-center gap-5 mb-5' onClick={() => handleClick('maps')} style={{ fontSize: 25, backgroundColor:activeIcon === 'maps' ? 'white' : ''}}>
            <SiGooglemaps style={{ fontSize: 25, color: activeIcon === 'maps' ? '#ef4444' : 'white' }} />
        </Link>
       
        
        {/* New Link at the Bottom */}
        
    </div>
    {/* <Link  className='flex justify-between items-center gap-2 mt-auto mb-5' onClick={() => handleClick('help')}>
            <img src={admin} alt="" className='h-10 w-10 p-2 rounded-full border border-#ef4444-600 shadow-md shadow-slate-400' />
           <div>
           <p className='text-md '>{user?.email}</p>
           <p className='text-md capitalize '>{user?.name}</p>
           </div>
           
        </Link> */}
</aside>
            <main className='w-full h-full'>
                <Outlet />
            </main>
        </div>
     
       </>
    );
};

export default Home;