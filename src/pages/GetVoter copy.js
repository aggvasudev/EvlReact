import React, { useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import Footer from '../components/Footer'
import Layout from './Layout';

function GetVoter() {
    const [language, setLanguage] = useState('urdu');
    const navigate = useNavigate();
    console.log(language);
    const handleNext = (e) => {
        e.preventDefault();
        navigate('/pay')
    }
    return (
        <div className="pt-4 sm:ml-64 h-screen">
            <div className="p-4 relative border-2 border-gray-200 rounded-lg">
                <div className="absolute right-0 top-0 rounded bg-gray-50 ">

                </div>

                <div className="pb-4 rounded bg-gray-50 ">
                    <p className="text-2xl text-black">
                        Chief Electoral Officer J&K
                    </p>
                    <p className="text-lg reporttemplate_1951 mt-3">چیف الیکٹورل آفیسر، جموں و کشمیر</p>
                </div>

                <div >
                    <label htmlFor="" className='text-lg'>Set language </label>
                    <select className='px-4 py-2 hover:bg-blue-900 rounded bg-blue-700 text-white' name="language" onChange={(e) => setLanguage(e.target.value)}>
                        <option value="urdu" className='hover:bg-red-700 text-transform: capitalize'  >English</option>
                        <option value="English" className='hover:bg-red-700 text-transform: capitalize' defaultValue="English">Urdu</option>
                    </select>
                </div>

                <div className="py-2 my-2 flex flex-col md:flex-row gap-3 md:gap-0 justify-between rounded bg-gradient-to-r from-[#354DD8] via-[#1D309C] to-[#374CC8] px-6">
                    <p className="text-xl text-white">Name- <span>Aijaj Hussain</span> </p>
                    <p className="text-xl text-white">Registration ID- <span>aijaj.hussain12@gmail.com</span> </p>
                </div>
                <div className="sm:w-full flex flex-col justify-center bg-form-blue rounded-lg md:rounded-none">
               
                <div className="w-full max-w-lg mx-auto mb-2">
                            <div className="flex justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600 w-1/2 flex items-center">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'> ووٹر کا نام </span>
                                        :
                                        <span> Select Year </span>
                                }</p>
                                <select className="form-select px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" aria-label="Default select example">
                                    <option selected>Select Year</option>
                                    <option value="1">1951</option>
                                    <option value="2">1957</option>
                                    <option value="3">1971</option>
                                    <option value="3">2008</option>
                                    </select>
                            </div>
                        </div>
                    <div className="md:grid-cols-2 grid pb-10 lg:px-28 ">
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'> ووٹر کا نام </span>
                                        :
                                        <span> Voter Name </span>
                                }</p>

                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'> باپ کا نام </span>
                                        :
                                        <span> Father's Name </span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none items-center" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'> اسمبلی حلقہ </span>
                                        :
                                        <span> Assembly Constituency</span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'> ضلع </span>
                                        :
                                        <span> District</span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none items-center" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'> تحصیل/میونسپلٹی </span>
                                        :
                                        <span>Tehsil/Municipality </span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'> پٹور ہلکا </span>
                                        :
                                        <span> Patwar Halqa </span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none items-center" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'> موہولا/سیکشن </span>
                                        :
                                        <span> Mohalla/Section </span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'> گھر کا نمبر </span>
                                        :
                                        <span> House number </span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none items-center" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'> وارڈ نمبر </span>
                                        :
                                        <span> Ward Number </span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                    </div>
                    <div className="w-full max-w-md mb-2 mx-auto justify-center flex flex-col lg:flex-row px-3 mt-4">
                        <button
                            onClick={
                                // ()=> navigate('pay')
                                handleNext
                            }
                            className="relative border hover:border-sky-600 duration-500 group cursor-pointer text-sky-50  overflow-hidden h-10 w-32 rounded-md bg-dark-blue p-2 flex justify-center items-center font-extrabold">
                            <div
                                className="absolute z-10 w-32 h-32 rounded-full group-hover:scale-150 transition-all  duration-500 ease-in-out bg-dark-blue">
                            </div>
                            <div
                                className="absolute z-10 w-24 h-24 rounded-full group-hover:scale-150 transition-all  duration-500 ease-in-out bg-blue-600">
                            </div>
                            <div
                                className="absolute z-10 w-16 h-16 rounded-full group-hover:scale-150 transition-all  duration-500 ease-in-out bg-blue-400">
                            </div>
                            <Link  className="z-10">Next</Link>
                            {/* <Link to='get-voter-id-pay'>Next</Link> */}
                            {/* <span>Next</span> */}
                        </button>
                    </div>
                </div>
            </div>
            {/* <footer className="h-6 w-full bg-dark-blue blue sticky top-full">
           <p className="text-center h-full items-center justify-center text-white flex">Copyright 2023. All rights reserved.</p>
       </footer> */}
{/* <Outlet /> */}
            <Footer />
        </div>


)
}

export default GetVoter