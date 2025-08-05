import React from 'react'
import { Link } from 'react-router-dom'
import Banner1 from '../assets/banner1.jpg'
import Banner2 from '../assets/banner2.jpg'
import Banner3 from '../assets/banner3.jpg'
import { Carousel, IconButton } from "@material-tailwind/react";

function BannerCarousel() {
    return (
        <div className="relative z-0">
            <Carousel autoplay={true} transition={{ duration: 1 }} loop={true}
                className=""
                prevArrow={({ handlePrev }) => (
                    <IconButton
                        variant="text"
                        color="white"
                        size="lg"
                        onClick={handlePrev}
                        className="!absolute top-2/4 left-4 -translate-y-2/4"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="h-6 w-6"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                            />
                        </svg>
                    </IconButton>
                )}
                nextArrow={({ handleNext }) => (
                    <IconButton
                        variant="text"
                        color="white"
                        size="lg"
                        onClick={handleNext}
                        className="!absolute top-2/4 !right-4 -translate-y-2/4"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="h-6 w-6"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                            />
                        </svg>
                    </IconButton>
                )}
            >
                {/* <Carousel transition={{ duration: 1 }} autoplay= {true}> */}
                <img
                    src={Banner1}
                    alt="image 1"
                    className="h-full w-full object-cover"
                />
                <img
                    src={Banner2}
                    alt="image 2"
                    className="h-full w-full object-cover"
                />
                <img
                    src={Banner1}
                    alt="image 3"
                    className="h-full w-full object-cover"
                />
                <img
                    src={Banner2}
                    alt="image 2"
                    className="h-full w-full object-cover"
                />
            </Carousel>
            {/* <div className="absolute inset-0 bg-gradient-to-b from-black to-black opacity-60 rounded-md mx-10 my-5 md:m-20"></div>
            <div className="absolute top-1/2 w-full mx-auto">
                
                <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 border border-blue-700 rounded underline">
                    <Link className='' to="/Login">Welcome to the  </Link>
                </button>
            </div> */}
            {/* <div className='absolute bottom-0 w-full z-10 h-modal   '>
                </div> */}
        </div>

    )
}

export default BannerCarousel