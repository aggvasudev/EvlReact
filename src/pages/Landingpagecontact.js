import React from 'react'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
// import Logo from '../components/Logo'
import Logo from '../assets/logo.png'
import { Carousel } from 'flowbite-react';
import Bannerfirst from '../assets/banner1.jpg'
import Landingheader from '../components/Landingheader';
import Blueheader from '../components/Blueheader';
import Banner2 from '../assets/banner2.jpg'
import Banner3 from '../assets/banner3.jpg'


function Landingpagecontact() {

    return (
        <div className='h-screen'>

          {/* <!-- assecibility header  --> */}
          <Blueheader />
            {/* landing header  */}
            <Landingheader />
            <div className="mb-2">
                    <img src={Bannerfirst} className='w-full object-cover' alt="..." />
            </div>
            <div className="flex lg:px-16 md:my-4 ">
              <hr className="w-full m-auto border-t-2 border-gray-300" />
              <h4 className='text-4xl text-center font-bold w-full px-4 text-nowrap'>
                    Contact Us
                </h4>
              <hr className="w-full m-auto border-t-2 border-gray-300" />
            </div>
                
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 my-5'>
                <div
                    className="flex flex-col items-center bg-white w-72 h-auto pt-5 pb-7 border border-gray-200 rounded-lg space-y-8 m-auto drop-shadow-xl"
                >
                    <section className="flex flex-col text-center space-y-1">
                        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                            Chief Electoral Officer
                        </h2>
                        <p className="text-slate-500 text-sm">Jammu & Kashmir</p>
                    </section>
                    <section className="space-y-2">
                        <div className="flex gap-2">
                            <svg
                                stroke-linejoin="round"
                                stroke-linecap="round"
                                stroke-width="1"
                                fill="none"
                                viewBox="0 0 24 24"
                                className="fill-blue-500 h-5 w-5 stroke-none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                                ></path>
                            </svg>
                            <span className="text-slate-500 text-sm">0194-2452654 (KMR)</span>
                        </div>
                        <div className="flex gap-2">
                            <svg
                                stroke-linejoin="round"
                                stroke-linecap="round"
                                stroke-width="1"
                                fill="none"
                                viewBox="0 0 24 24"
                                className="fill-blue-500 h-5 w-5 stroke-none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                                ></path>
                            </svg>
                            <span className="text-slate-500 text-sm">0191-2477519 (JMU)</span>
                        </div>
                        <div className="flex gap-2">
                            <svg
                                stroke-linejoin="round"
                                stroke-linecap="round"
                                stroke-width="1"
                                fill="none"
                                viewBox="0 0 24 24"
                                className="fill-blue-500 h-5 w-5 stroke-white"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                                ></path>
                                <polyline points="22,6 12,13 2,6"></polyline>
                            </svg>
                            <span className="text-slate-500 text-sm">ceo-jk[at]nic[dot]in</span>
                        </div>
                    </section>
                    {/* <section className="flex w-full flex-col space-y-2 px-9">
                        <button
                            className="py-3 font-medium tracking-wide capitalize transition-colors duration-300 transform bg-gray-100 rounded-md hover:bg-gray-200 text-sm text-gray-600"
                        >
                            First Buttom
                        </button>
                        <button
                            className="py-3 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-500 rounded-md hover:bg-blue-600"
                        >
                            Accept
                        </button>
                    </section> */}
                </div>

                <div
                    className="flex flex-col items-center bg-white w-72 h-auto pt-5 pb-7 border border-gray-200 rounded-lg space-y-8 m-auto drop-shadow-xl"
                >
                    <section className="flex flex-col text-center space-y-1">
                        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                        Administrative Secretary Election Department
                        </h2>
                        <p className="text-slate-500 text-sm">Jammu & Kashmir</p>
                    </section>
                    <section className="space-y-2">
                        <div className="flex gap-2">
                            <svg
                                stroke-linejoin="round"
                                stroke-linecap="round"
                                stroke-width="1"
                                fill="none"
                                viewBox="0 0 24 24"
                                className="fill-blue-500 h-5 w-5 stroke-none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                                ></path>
                            </svg>
                            <span className="text-slate-500 text-sm">0194-2452654 (KMR)</span>
                        </div>
                        <div className="flex gap-2">
                            <svg
                                stroke-linejoin="round"
                                stroke-linecap="round"
                                stroke-width="1"
                                fill="none"
                                viewBox="0 0 24 24"
                                className="fill-blue-500 h-5 w-5 stroke-none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                                ></path>
                            </svg>
                            <span className="text-slate-500 text-sm">0191-2477519 (JMU)</span>
                        </div>
                        <div className="flex gap-2">
                            <svg
                                stroke-linejoin="round"
                                stroke-linecap="round"
                                stroke-width="1"
                                fill="none"
                                viewBox="0 0 24 24"
                                className="fill-blue-500 h-5 w-5 stroke-white"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                                ></path>
                                <polyline points="22,6 12,13 2,6"></polyline>
                            </svg>
                            <span className="text-slate-500 text-sm">ceo-jk[at]nic[dot]in</span>
                        </div>
                    </section>
                    {/* <section className="flex w-full flex-col space-y-2 px-9">
                        <button
                            className="py-3 font-medium tracking-wide capitalize transition-colors duration-300 transform bg-gray-100 rounded-md hover:bg-gray-200 text-sm text-gray-600"
                        >
                            First Buttom
                        </button>
                        <button
                            className="py-3 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-500 rounded-md hover:bg-blue-600"
                        >
                            Accept
                        </button>
                    </section> */}
                </div>

            </div>

<Footer />

        </div>
    )
}

export default Landingpagecontact