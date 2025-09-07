import React, { useContext, useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate, useNavigation } from 'react-router-dom';
import { HiDocumentReport, HiOutlineViewList } from 'react-icons/hi';
import { TbLayoutDashboardFilled, TbMessageFilled, TbReportSearch } from 'react-icons/tb';
import { MdMyLocation, MdOutlineDashboardCustomize, MdOutlineMessage, MdOutlinePendingActions } from 'react-icons/md';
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
import { useMessageCount } from '../context/MessageCountContext';


const Home = () => {
    const user = useSelector(state => state?.user?.user);
    const [activeIcon, setActiveIcon] = useState(null);
    const location = useLocation();
    const dispatch = useDispatch();
    const navigate = useNavigate();
        const { totalUnreadCount } = useMessageCount(); // Access the context

    const handleClick = (icon) => {
        setActiveIcon(icon);
    };

    const pageNames = {
        '/overview': 'Overview',
        '/actions': 'Actions',
        '/messages': 'Messages',
        '/users': 'All Users',
        '/maps': 'Maps',
        '/reports': 'Reports',
        '/settings': 'Settings',
    };

    const currentPageName = pageNames[location.pathname] || 'Home';

    const handleLogout = async () => {
        const fetchData = await fetch(SummaryApi.logout_user.url, {
            method: SummaryApi.logout_user.method,
            credentials: "include"
        });
        const data = await fetchData.json();
        if (data.success) {
            navigate('/login');
            dispatch(setUserDetails(null));
        }
    };

    return (
        <div className='flex h-screen'>
            <aside className='bg-red-500  h-full px-4 shadow-md shadow-slate-300 flex flex-col justify-between overflow-y-auto'>
                <div className='mt-10 grid'>
                    <Link to={'/overview'} className='flex p-2 rounded-xl justify-center items-center gap-5 mb-5' onClick={() => handleClick('overview')} style={{ fontSize: 25, backgroundColor: activeIcon === 'overview' ? 'white' : '' }}>
                        <MdOutlineDashboardCustomize style={{ fontSize: 25, color: activeIcon === 'overview' ? 'red' : 'white' }} />
                    </Link>
                    <Link 
                        to={'/messages'} 
                        className='flex p-2 rounded-xl justify-center items-center gap-5 mb-5 relative' 
                        onClick={() => handleClick('messages')} 
                        style={{ fontSize: 25, backgroundColor: activeIcon === 'messages' ? 'white' : '' }}
                        >
                            <div className='relative'>
                                <TbMessageFilled style={{ fontSize: 25, color: activeIcon === 'messages' ? '#ef4444' : 'white' }} />
                                {totalUnreadCount > 0 && (
                                    <span className='absolute top-0 right-0 bg-red-400 bg-gradient-to-r from-red-500 to-gray-200 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 border ease-in-out  p-1 text-xs rounded-full font-semibold' style={{ transform: 'translate(50%, -50%)' }}>
                                        {totalUnreadCount}
                                    </span>
                                )}
                    </div>
                </Link>
                                    <Link to={'/actions'} className='flex p-2 rounded-xl justify-center items-center gap-5 mb-5' onClick={() => handleClick('actions')} style={{ fontSize: 25, backgroundColor: activeIcon === 'actions' ? 'white' : '' }}>
                        <CiCircleList style={{ fontSize: 25, color: activeIcon === 'actions' ? '#ef4444' : 'white' }} />
                        
                    </Link>
                    <Link to={'/users'} className='flex p-2 rounded-xl justify-center items-center gap-5 mb-5' onClick={() => handleClick('users')} style={{ fontSize: 25, backgroundColor: activeIcon === 'users' ? 'white' : '' }}>
                        <GoPerson style={{ fontSize: 25, color: activeIcon === 'users' ? '#ef4444' : 'white' }} />
                    </Link>
                     <Link to={'/pointers'} className='flex p-2 rounded-xl justify-center items-center gap-5 mb-5' onClick={() => handleClick('pointers')} style={{ fontSize: 25, backgroundColor: activeIcon === 'pointers' ? 'white' : '' }}>
                        <MdMyLocation style={{ fontSize: 25, color: activeIcon === 'pointers' ? '#ef4444' : 'white' }} />
                    </Link>
                    <Link to={'/reports'} className='flex p-2 rounded-xl justify-center items-center gap-5 mb-5' onClick={() => handleClick('reports')} style={{ fontSize: 25, backgroundColor: activeIcon === 'reports' ? 'white' : '' }}>
                        <TbReportSearch style={{ fontSize: 25, color: activeIcon === 'reports' ? '#ef4444' : 'white' }} />
                    </Link>
                </div>
            </aside>
            <main className='flex-1 overflow-y-auto'>
                <Outlet />
            </main>
        </div>
    );
};

export default Home;