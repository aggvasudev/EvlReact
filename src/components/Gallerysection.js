import { Banner } from 'flowbite-react';
import React from 'react';
import Banner1 from '../assets/banner1.jpg'
import Banner2 from '../assets/banner2.jpg'
import Banner3 from '../assets/banner3.jpg'
import Banner4 from '../assets/banner4.jpg'
import Banner5 from '../assets/banner5.jpg'
import Banner6 from '../assets/banner6.jpg'
import Banner7 from '../assets/banner7.jpg'
import Banner8 from '../assets/banner8.jpg'
import Banner9 from '../assets/registration_image.jpg'

function Gallerysection() {


    return (
        <div>
            <div className="flex lg:px-16 md:my-8 my-5">
                <hr className="w-full m-auto border-t-2 border-gray-300" />
                <h4 className='text-4xl text-center font-semibold w-full'>
                    Photo Gallery
                </h4>
                <hr className="w-full m-auto border-t-2 border-gray-300" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:px-16 mb-8">
                <div className="grid gap-4">
                    <div>
                        <img className="h-auto max-w-full rounded-lg" src={Banner8} alt="" />
                    </div>
                    <div>
                        <img className="h-auto max-w-full rounded-lg" src={Banner2} alt="" />
                    </div>
                    <div>
                        {/* <img className="h-auto max-w-full rounded-lg" src={Banner7} alt="" /> */}
                    </div>
                </div>
                <div className="grid gap-4">
                    <div>
                        <img className="h-auto max-w-full rounded-lg" src={Banner4} alt="" />
                    </div>
                    <div>
                        <img className="h-auto max-w-full rounded-lg" src={Banner5} alt="" />
                    </div>
                    <div>
                        {/* <img className="h-auto max-w-full rounded-lg" src={Banner6} alt="" /> */}
                    </div>
                </div>
                <div className="grid gap-4">
                    <div>
                        <img className="h-auto max-w-full rounded-lg" src={Banner9} alt="" />
                    </div>
                    <div>
                        {/* <img className="h-auto max-w-full rounded-lg" src={Banner3} alt="" /> */}
                    </div>
                    <div>
                        {/* <img className="h-auto max-w-full rounded-lg" src={Banner4} alt="" /> */}
                    </div>
                </div>
                <div className="grid gap-4">
                <div>
                        <img className="h-auto max-w-full rounded-lg" src={Banner7} alt="" />
                    </div>
                    <div>
                        <img className="h-auto max-w-full rounded-lg" src={Banner3} alt="" />
                    </div>
                    <div>
                        {/* <img className="h-auto max-w-full rounded-lg" src={Banner8} alt="" /> */}
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Gallerysection;
