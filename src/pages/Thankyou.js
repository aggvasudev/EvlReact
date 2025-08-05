import React from 'react'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
// import Logo from '../components/Logo'
import Logo from '../assets/logo.png'
import { Carousel } from 'flowbite-react';
import Bannerfirst from '../assets/banner1.jpg'
import Banner2 from '../assets/banner2.jpg'
import Banner3 from '../assets/banner3.jpg'
import Landingheader from '../components/Landingheader';
import Blueheader from '../components/Blueheader';


function Thankyou() {

    return (
        <div>

            {/* <!-- assecibility header  --> */}
            <Blueheader />
            {/* landing header  */}
            <Landingheader />

            <div class="flex h-[85vh] items-center justify-center bg-gray-50">
                <div>
                    <div class="flex flex-col items-center space-y-4">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-28 w-28 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h1 class="text-4xl font-bold text-gray-800">Thank You!</h1>
                        <p class="text-center text-gray-600">We’ve received your feedback and truly appreciate you taking the time to reach out.</p>
                        <p class="text-center text-gray-600">Your feedback is our priority and will be addressed promptly by our team.</p>
                        <a href="/evl" class="inline-flex items-center rounded border border-indigo-600 bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 focus:outline-none focus:ring">
                            <svg xmlns="http://www.w3.org/2000/svg" class="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                            </svg>
                            <span class="text-sm font-medium">Home</span>
                        </a>
                    </div>
                </div>
            </div>


            <Footer />
        </div>
    )
}

export default Thankyou