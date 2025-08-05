import React from 'react'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import Logo from '../assets/logo.png'
import Banner2 from '../assets/banner2.jpg'

import step1 from '../assets/Manual/step1.png'
import step2 from '../assets/Manual/step2.png'
import step3 from '../assets/Manual/step3.png'
import step4 from '../assets/Manual/step4.png'
import step5 from '../assets/Manual/step5.png'
import step6 from '../assets/Manual/step6.png'
import step7 from '../assets/Manual/step7.png'
import step8 from '../assets/Manual/step8.png'
import step9 from '../assets/Manual/step9.png'
import step10 from '../assets/Manual/step10.png'



function Usermanual() {

    return (
        <div>

            {/* <!-- assecibility header  --> */}
            <div className="bg-dark-blue flex py-1 justify-between px-6">
                {/* contact number  */}
                <div className="flex gap-4">
                    <div className="flex">
                        <i className="fa-solid fa-phone py-1 text-white"></i>
                        <p className="text-white px-2">Jammu- <span>7006424772</span>
                        </p>
                    </div>
                    <div className="flex">
                        <i className="fa-solid fa-phone py-1 text-white"></i>
                        <p className="text-white px-2">Kashmir- <span>7006424772</span>
                        </p>
                    </div>
                </div>
                {/* home button  */}
                <div>
                    <button className="text-orange-500">
                        <Link to="/" className="z-10">
                            <i className="fa-solid fa-house text-white"></i>
                        </Link>
                    </button>
                </div>
            </div>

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

                {/* right side navbar  */}
                <div>
                    {/* login signup button  */}
                    <div className="flex max-md:mt-4 justify-center md:justify-end gap-2">
                        <Link to="/Login" className="bg-[#fff] border-2 border-[#959595] rounded-lg text-black px-6 py-2 text-base hover:border-[#000] cursor-pointer transition">
                            LOGIN
                        </Link>
                        <Link to="/register" className="bg-[#292929] border-2 border-[#3e3e3e] rounded-lg text-white px-6 py-2 text-base hover:border-[#fff] cursor-pointer transition">
                            SIGN UP
                        </Link>
                    </div>
                    {/* main navbar  */}
                    <nav className="flex mt-2 gap-2 justify-center md:justify-end">

                        <Link to="/" className="bg-blue-500 hover:bg-orange-500 text-white font-bold py-2 px-4 rounded">
                            Home
                        </Link>

                        <Link to="/Landingpageabout" className="bg-blue-500 hover:bg-orange-500 text-white font-bold py-2 px-4 rounded">
                            About Us
                        </Link>

                        <Link to="/Landingpagecontact" className="bg-blue-500 hover:bg-orange-500 text-white font-bold py-2 px-4 rounded">
                            Contact Us
                        </Link>

                    </nav>
                </div>
            </header>

            <div className="">
                <img src={Banner2} className='w-full h-80 object-cover' alt="..." />
            </div>


            <div className=''>
                <div className='flex bg-orange-100'>
                    <img src={step1} className='w-1/2 p-3' alt="..." />
                    <div className='w-1/2'>
                        <p>sample text to the right</p>
                    </div>
                </div>
                <div className='flex bg-blue-100 mt-2'>
                    <div className='w-1/2'>
                        <p>sample text to the right</p>
                    </div>
                    <img src={step2} className='w-1/2 p-3' alt="..." />
                </div>
                <div className='flex bg-orange-100'>
                    <img src={step1} className='w-1/2 p-3' alt="..." />
                    <div className='w-1/2'>
                        <p>sample text to the right</p>
                    </div>
                </div>
                <div className='flex bg-blue-100 mt-2'>
                    <div className='w-1/2'>
                        <p>sample text to the right</p>
                    </div>
                    <img src={step2} className='w-1/2 p-3' alt="..." />
                </div>
                <div className='flex bg-orange-100'>
                    <img src={step1} className='w-1/2 p-3' alt="..." />
                    <div className='w-1/2'>
                        <p>sample text to the right</p>
                    </div>
                </div>
                <div className='flex bg-blue-100 mt-2'>
                    <div className='w-1/2'>
                        <p>sample text to the right</p>
                    </div>
                    <img src={step2} className='w-1/2 p-3' alt="..." />
                </div>
            </div>

            <Footer />
        </div>
    )
}

export default Usermanual