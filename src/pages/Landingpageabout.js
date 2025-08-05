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


function Landingpageabout() {

    return (
        <div>

            {/* <!-- assecibility header  --> */}
            <Blueheader />
            {/* landing header  */}
            <Landingheader />

            <div className="">
                <img src={Banner2} className='w-full object-cover' alt="..." />
            </div>
            <div className="flex lg:px-16 md:my-4">
              <hr className="w-full m-auto border-t-2 border-gray-300" />
              <h4 className='text-4xl text-center font-bold w-full px-4 text-nowrap'>
                    Payment Terms & Conditions
                </h4>
              <hr className="w-full m-auto border-t-2 border-gray-300" />
            </div>
           
            <div className=' max-w-7xl my-8 mx-auto gap-4'>
                <div className="flex flex-col ps-5 mb-5 bg-white w-full h-auto pt-5 pb-7 border border-gray-200 rounded-lg space-y-8 drop-shadow-2xl mx-auto">
                    <section className="flex flex-col text-left space-y-1">
                        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                        Terms and Conditions
                        </h2>
                        {/* <p className="text-slate-500 text-sm">Subtitle on your Card</p> */}
                    </section>
                    <section className="space-y-2">
                        
                        <div className="flex gap-2">

                            <span className="text-slate-500 text-md text-justify px-5">For payment related queries Customer can contact at pgsupport @billdesk.com.
</span>
                        </div>
                    </section>
                   
                </div>
                <div className="flex flex-col ps-5 mb-5 bg-white w-full h-auto pt-5 pb-7 border border-gray-200 rounded-lg space-y-8 drop-shadow-2xl mx-auto">
                    <section className="flex flex-col text-left space-y-1">
                        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                        Cancellation policy
                        </h2>
                        {/* <p className="text-slate-500 text-sm">Subtitle on your Card</p> */}
                    </section>
                    <section className="space-y-2">
                        
                        <div className="flex gap-2">

                            <span className="text-slate-500 text-md text-justify px-5">No amount shall be deducted in case of order cancellation.</span>
                        </div>
                    </section>
                   
                </div>
                <div className="flex flex-col ps-5 mb-5 bg-white w-full h-auto pt-5 pb-7 border border-gray-200 rounded-lg space-y-8 drop-shadow-2xl mx-auto">
                    <section className="flex flex-col text-left space-y-1">
                        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                        Refund Policy
                        </h2>
                        {/* <p className="text-slate-500 text-sm">Subtitle on your Card</p> */}
                    </section>
                    <section className="space-y-2">
                        
                        <div className="flex gap-2">

                            <span className="text-slate-500 text-md text-justify px-5">1. Full refund will be credited back into customer’s account within 48
hours in case of order failure, after deducting bank’s processing
charges (if any). <br></br>
2. In case, the refund not received within the stipulated time, kindly
contact bank’s customer care.
</span>
                        </div>
                    </section>
                   
                </div>
                <div className="flex flex-col ps-5 mb-5 bg-white w-full h-auto pt-5 pb-7 border border-gray-200 rounded-lg space-y-8 drop-shadow-2xl mx-auto">
                    <section className="flex flex-col text-left space-y-1">
                        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                        Privacy policy
                        </h2>
                        {/* <p className="text-slate-500 text-sm">Subtitle on your Card</p> */}
                    </section>
                    <section className="space-y-2">
                        
                        <div className="flex gap-2">

                            <span className="text-slate-500 text-md text-justify px-5">No credentials shall be saved for card, UPI or any payment method.
</span>
                        </div>
                    </section>
                   
                </div>

            </div>
            <Footer />
        </div>
    )
}

export default Landingpageabout