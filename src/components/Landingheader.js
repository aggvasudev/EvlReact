import React, { useState } from 'react'
import Logo from '../assets/logo.png'
import { Link } from 'react-router-dom'
import DialogDefault from './Popupmodal'
import { useNavigate } from 'react-router-dom'; // If using React Router

function Landingheader() {
    const [isHovered, setIsHovered] = useState(false);
    const navigate = useNavigate(); // For React Router navigation

    const handleClick = () => {
        // Option 1: Navigate using React Router (if you're using it)
        navigate('/evl/FormValidationPage');

    };
    return (

        <div>
            <header className="md:flex my-4 max-md:mx-2 justify-between mx-4 flex-col md:flex-row">
                {/* <!-- Chief electoral logo  --> */}
                <div className="flex justify-center items-center">
                    <div>
                        <img className="w-20" src={Logo} alt="" srcset="" />
                    </div>
                    <div className="ms-3 leading-tight">
                        <p className="text-left font-medium">मुख्य निर्वाचन अधिकारी, जम्मू एवं कश्मीर</p>
                        <p className="text-left font-bold">Chief Electoral Officer, Jammu & Kashmir</p>
                        <p className="text-left font-medium reporttemplate_1951 leading-loose">چیف الیکٹورل آفیسر، جموں و کشمیر</p>
                    </div>
                </div>

                <div className='text-white'>
                    <p className='text-[#ff671f] uppercase font-bold'>
                        Welcome to Project SAROVAR
                    </p>
                    <h4 className='text-black uppercase'>Self Attested Report of Ventage Electoral Roll</h4>
                </div>
                {/* right side navbar  */}
                <div className='my-auto'>
                    {/* login signup button  */}
                    <div className="flex max-md:mt-4 justify-center md:justify-end gap-2">
                        <DialogDefault />

                    </div>
                    {/* main navbar  */}
                    <nav className="flex gap-2 justify-center md:justify-end">

                        {/* <Link to="/" className="bg-blue-500 hover:bg-orange-500 text-white text-sm my-auto py-1 px-3 font-bold md:py-2 md:px-4 rounded">
                Home
            </Link>

            <Link to="/Landingpageabout" className="bg-blue-500 hover:bg-orange-500 text-white text-sm my-auto py-1 px-3 font-bold md:py-2 md:px-4 rounded">
                About Us
            </Link>

            <Link to="/Landingpagecontact" className="bg-blue-500 hover:bg-orange-500 text-white text-sm my-auto py-1 px-3 font-bold md:py-2 md:px-4 rounded">
                Contact Us
            </Link> */}
                        {/* <Link to="/Adminlogin2" className="bg-blue-500 hover:bg-orange-500 text-white font-bold py-2 px-4 rounded">
                Admin Login
            </Link> */}

                    </nav>
                </div>
            </header>
            <button
                className="flex gap-1 fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 ease-in-out animate-bounce z-50 "
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={handleClick}
                title="Give Feedback"
            >
                {/* Clean Envelope Icon */}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className={`h-6 w-6 transition-transform duration-300 ${isHovered ? 'rotate-12' : 'rotate-0'
                        }`}
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                </svg>
                <p>Raise Support Incident</p>
            </button>
        </div>


    )
}

export default Landingheader