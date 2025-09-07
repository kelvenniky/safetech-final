import React, { useContext, useState } from 'react';
import looo from "../assets/looo.png";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import SummaryApi from '../common';
import Context from '../context';
import { TextGenerateEffect } from '../components/ui/TextGenerateEffect';

const Login = () => {
        const words = `SafeTech`

    const [showPassword, setShowPassword] = useState(false);
    const [data, setData] = useState({
        email: "",
        password: "",
    });

    const navigate = useNavigate();
    const { fetchUserDetails } = useContext(Context);

    const handleOnChange = (e) => {
        const { name, value } = e.target;
        setData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const dataResponse = await fetch(SummaryApi.signIn.url, {
            method: SummaryApi.signIn.method,
            credentials: "include",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const mydata = await dataResponse.json();
        console.log("product data", mydata);

        if (mydata.success) {
            localStorage.setItem("token", mydata.data);
            toast.success(mydata.message);
            navigate('/');
            fetchUserDetails();
        }

        if (mydata.error) {
            toast.error(mydata.message);
        }
    };

    return (
        <section id='login' className="flex items-center   justify-center h-screen">
           
            <div className='bg-white p-5 w-full max-w-sm mx-auto rounded-lg'>
                 <div className='flex items-center justify-center'>
                            <TextGenerateEffect duration={2} filter={false} words={words} />
            </div>
                <div className='w-20 h-20 mx-auto'>
                    <img src={looo} alt="login icon" />
                </div>
                <form onSubmit={handleSubmit} className='pt-6 flex flex-col gap-2'>
                    <div className='grid'>
                        <label>Email:</label>
                        <div className='bg-slate-100 p-2'>
                            <input 
                                type="email"
                                placeholder='Enter email'
                                name='email'
                                value={data.email}
                                onChange={handleOnChange}
                                className='w-full h-full outline-none bg-transparent' 
                            />
                        </div>
                    </div>
                    <div>
                        <label>Password:</label>
                        <div className='bg-slate-100 p-2 flex'>
                            <input 
                                type={showPassword ? "text" : "password"}
                                placeholder='Enter password'
                                name='password'
                                value={data.password}
                                onChange={handleOnChange}
                                className='w-full h-full outline-none bg-transparent' 
                            />
                            <div className='cursor-pointer text-xl' onClick={() => setShowPassword(prev => !prev)}>
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </div>
                        </div>
                        <Link to={"/forgot-password"} className='block w-fit ml-auto hover:underline hover:text-red-600'>
                            Forgot password?
                        </Link>
                    </div>
                    <button className='bg-red-600 text-white hover:bg-red-700 w-full px-6 py-2 rounded-full hover:scale-110 transition-all mx-auto block mt-6 max-w-[150px]'>Login</button>
                </form>
                <p className='my-2'>Don't have an account? <Link to={'/signUp'} className='text-red-700 hover:underline hover:text-red-700'>Sign Up</Link></p>
            </div>
        </section>
    );
};

export default Login;