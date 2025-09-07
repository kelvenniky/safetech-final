import React from 'react'
import Logo from './Logo'
import { CiSearch } from "react-icons/ci";
import { FaRegCircleUser } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import SummaryApi from '../common';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { setUserDetails } from '../../store/userslice';
import { TbUserPlus } from 'react-icons/tb';
import { TextGenerateEffect } from './ui/TextGenerateEffect';
import looo from '../assets/looo.png'




const Header = ({ currentPage }) => {
    const words = `SafeTech`


  const navigate = useNavigate()

  const user = useSelector(state => state?.user?.user)
  const dispatch = useDispatch()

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
    }
    if(data.error){
      toast.error(data.message)
    }

  }
  return (
    <header className='h-16 w-full border  shadow-md '>
      <div className='h-full bg-red-100   flex items-center  px-4 justify-between'>
              <div className='flex justify-center items-center gap-2 '>
                              <img src={looo} alt="login icon" className='w-12 h-12' />
        
            <TextGenerateEffect duration={2} filter={false} words={words} />
              </div>

      

       
        <div className='flex items-center gap-7'>
        <div className="flex items-center gap-2">
          <TbUserPlus size={20}/>

            <p className="capitalize">{user?.name}</p>
        </div>
        
     

          <div>
            {
              user?._id ?(
                <button className='px-3 bg-red-600 py-1 text-white hover:bg-red-700 rounded-full' onClick={handleLogout}>Logout</button>

              ):
              (
                <Link to={"/login"}className='px-3 bg-red-600 py-1 text-white hover:bg-red-700 rounded-full'>Login</Link>

              )

            }
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header