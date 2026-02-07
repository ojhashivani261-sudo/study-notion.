import React from 'react'
import logo from '../../assets/Logo/Logo-Full-Light.png'
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
const Topbar = () => {
    const [open, setOpen] = React.useState(false);
    const ref = React.useRef();
    const navigate = useNavigate();
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (ref.current && !ref.current.contains(event.target)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);
    return (
        <div className='bg-black text-white'>

            <div className="h-16  shadow flex items-center justify-between px-6">
                <div className='flex items-center'>
                    <img onClick={()=>{
                        navigate('/instructor');
                    }} src={logo} alt="Logo" className='w-32 mt-4 ml-4' />
                </div>
                <div className='flex gap-6 mr-4 relative ' ref={ref}>
                    {/* BUTTON */}
                    <button
                        onClick={() => setOpen(!open)}
                        className="flex items-center gap-2 hover:text-teal-400"
                    >
                        <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-black font-bold">
                            I
                        </div>
                        <span>Profile</span>
                    </button>

                    {/* DROPDOWN */}
                    {open && (
                        <div className="absolute right-0 mt-3 w-44 bg-gray-900 border border-gray-700 rounded-lg shadow-lg">
                            <ul className="text-sm">
                                <li className="px-4 py-2 hover:bg-gray-800 cursor-pointer">
                                    My Account
                                </li>
                                <li className="px-4 py-2 hover:bg-gray-800 cursor-pointer">
                                    Courses
                                </li>
                                <li className="px-4 py-2 hover:bg-gray-800 cursor-pointer text-red-400">
                                    Logout
                                </li>
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Topbar