import React, { useState, useEffect } from 'react';
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import {  useNavigate } from "react-router-dom";



function Report_choose_2008() {

      const navigate = useNavigate();

      sessionStorage.removeItem("familyId");


    var id;
    var mobileNumber;
    var email;
    var full_name;
     var purposedocs
     purposedocs=sessionStorage.getItem("purposedocs")
    id= sessionStorage.getItem("id");
    full_name= sessionStorage.getItem("firstName")
    email= sessionStorage.getItem("emailId");
    mobileNumber=  sessionStorage.getItem("mobileNumber")

    
  const famiyid=sessionStorage.getItem("familyId2008");
    // checkbox validation 
    const handleCheckboxChange = (event) => {
        setIsChecked(event.target.checked);
    };

    const handleButtonClick = (event) => {
        if (!isChecked) {
            alert('You must acknowledge that the voter ID card information is correct before proceeding.');
            return;
        }
        createOrderApi();
    };


    // const handleButtonClickpdf = (event) => {
       
    // };


    
    var email;
    var full_name;

    const [borderid, setBorderid] = useState('');
    const [mcid, setMcid] = useState('');
    const [orderid, setOrderid] = useState('');
    const [authToken, setAuthToken] = useState('');

    full_name = sessionStorage.getItem("firstName")
    email = sessionStorage.getItem("emailId");

    const [showSpinner, setShowSpinner] = useState(false);

   
  
  

    const createOrderApi = async (e) => {

        const formdata = new FormData();
            formdata.append("familyId", famiyid);
            formdata.append("mobile", mobileNumber);

        const myHeaders = new Headers();
        myHeaders.append("Authorization",   "Bearer "+sessionStorage.getItem("token"));
        myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
        const raw = "";
        const requestOptions = {
            method: "POST",
            body: formdata,
            headers: myHeaders,
            redirect: "follow",
            // mode: 'no-cors'
        };

        const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/pay/createOrder", requestOptions);
        const result = await response.json();


        
    if (result.bdorderid) setBorderid(result.bdorderid);
    if (result.orderid) setOrderid(result.orderid);
    if (result.mercid) setMcid(result.mercid);
    if (result.links && result.links.length > 1 && result.links[1].headers && result.links[1].headers.authorization) {
        setAuthToken(result.links[1].headers.authorization);
    }
        // setBorderid(result.bdorderid);
        // setOrderid(result.orderid);
        // setMcid(result.mercid);
        // setAuthToken(result.links[1].headers.authorization);

        setShowSpinner(true);
    };

    useEffect(() => {
        // Call loadBillDeskSdk when borderid, mcid, and authToken change
        if (borderid && mcid && authToken) {
            loadXMLDoc();
        }
    }, [borderid, mcid, authToken]);

    const loadXMLDoc = () => {
        const config = {
            merchantLogo: "",
            flowConfig: {
                merchantId: mcid,
                bdOrderId: borderid,
                returnUrl: "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/statusPayment",
                authToken: authToken,
                childWindow: false
            },
            flowType: "payments"
        };

        window.loadBillDeskSdk(config);
    };
    const [isChecked, setIsChecked] = useState(false);


    const handleButtonClickviewpdf = (event) => {
        navigate(`/evl/ReportTemplate_2008?familyId=${famiyid}&currentUser=${mobileNumber}`);

    };


    return (
        <div className="pt-4 sm:ml-64 h-screen">
            <div className="pb-4 rounded bg-gray-50 ">
                <p className="text-center font-medium">मुख्य निर्वाचन अधिकारी, जम्मू एवं कश्मीर</p>
                <p className="text-2xl text-black">
                    Chief Electoral Officer J&K
                </p>
                <p className="text-lg reporttemplate_1951 mt-3">چیف الیکٹورل آفیسر، جموں و کشمیر</p>
            </div>
            <div className="py-2 my-2 flex flex-col md:flex-row gap-3 md:gap-0 justify-between rounded bg-gradient-to-r from-[#354DD8] via-[#1D309C] to-[#374CC8] px-6">
                <p className="text-xl text-white">Name- <span> {full_name || "N/A"}</span> </p>
                <p className="text-xl text-white">Registration ID- <span>{email || "N/A"}</span> </p>
            </div>


            <div className="p-4 relative border-2 border-gray-200 rounded-lg">
                <div className="absolute right-0 top-0 rounded bg-gray-50 ">

                </div>

                <div className="sm:w-full flex flex-col justify-center bg-white rounded-lg md:rounded-none">
                    <div className=" ">
                        <div>
                            <li className="grid-cols-2 grid pb-2 lg:mx-28 md:gap-36 gap-20 border-b border-gray-500 bg-orange-200 mb-8">
                                <p className="text-right text-lg font-bold">Total Amount</p>
                                <p className="text-left">20 Rs</p>
                            </li>
                        </div>
                        <ul>
                        <li className="grid-cols-2 grid pb-2 lg:mx-28 md:gap-36 gap-20 border-b border-gray-500">
                                <p className="text-right text-lg font-bold">User Name</p>
                                <p className="text-left">{full_name || "N/A"}</p>
                            </li>
                            <li className="grid-cols-2 grid pb-2 lg:mx-28 md:gap-36 gap-20 border-b border-gray-500">
                                <p className="text-right text-lg font-bold">Mobile Number</p>
                                <p className="text-left">{mobileNumber || "N/A"}</p>
                            </li>
                            <li className="grid-cols-2 grid pb-2 lg:mx-28 md:gap-36 gap-20 border-b border-gray-500">
                                <p className="text-right text-lg font-bold">purpose of Document</p>
                                <p className="text-left">{purposedocs || "N/A"}</p>
                            </li>
                            <li className="grid-cols-2 grid pb-2 lg:mx-28 md:gap-36 gap-20 border-b border-gray-500">
                                <p className="text-right text-lg font-bold"> year</p>
                                <p className="text-left">2008</p>
                            </li>
                            {/* <li className="grid-cols-2 grid pb-2 lg:mx-28 md:gap-36 gap-20">
                                <p className="text-right text-lg font-bold">Address</p>
                                <p className="md:w-2/3">Basement, Nawa- I/subh Complex, Nawa - e - subh road, Zero Bridge, Near radio, Srinagar, Jammu and Kashmir 190001</p>
                            </li> */}

                        </ul>

                        <div className="justify-center mx-38">
                            <label className="flex items-center text-white justify-center">
                                <input
                                    className="mr-4 dark:border-white-400/20 dark:scale-100 transition-all duration-500 ease-in-out dark:hover:scale-110 dark:checked:scale-100 w-5 h-5"
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={handleCheckboxChange}
                                />
                                <p className="text-black font-medium">I acknowledge that the above voter ID card information is correct and for my personal use.</p>
                            </label>
                        </div>

                    </div>
                    <div className="w-full max-w-md mb-2 mx-auto justify-center flex flex-col lg:flex-row px-3 mt-4">
                        <button
                            onClick={handleButtonClick}
                            className="mx-auto relative group cursor-pointer text-sky-50 overflow-hidden h-16 w-64 rounded-md bg-sky-800 p-2 flex justify-center items-center font-extrabold"
                        >
                            <div className="absolute top-3 right-20 group-hover:top-12 group-hover:-right-12 z-10 w-40 h-40 rounded-full group-hover:scale-150 group-hover:opacity-50 duration-500 bg-sky-900"></div>
                            <div className="absolute top-3 right-20 group-hover:top-12 group-hover:-right-12 z-10 w-32 h-32 rounded-full group-hover:scale-150 group-hover:opacity-50 duration-500 bg-sky-800"></div>
                            <div className="absolute top-3 right-20 group-hover:top-12 group-hover:-right-12 z-10 w-24 h-24 rounded-full group-hover:scale-150 group-hover:opacity-50 duration-500 bg-sky-700"></div>
                            <div className="absolute top-3 right-20 group-hover:top-12 group-hover:-right-12 z-10 w-14 h-14 rounded-full group-hover:scale-150 group-hover:opacity-50 duration-500 bg-sky-600"></div>
                            <p className="z-10">Pay Now</p>
                        </button>
                    </div>

                    <div className="w-full max-w-md mb-2 mx-auto justify-center flex flex-col lg:flex-row px-3 mt-4">
                    {/* { <button
                            onClick={handleButtonClickviewpdf}
                     className="py-3 text-lg font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-500 rounded-md hover:bg-blue-600">
          View pdf Now
            </button> } */}
                    </div>
                </div>

            </div>
            {/* <div className="mt-3">
                <h1 className='text-3xl'>Payment Gateway</h1>
                <a href="#" onClick={createOrderApi} role="button" className="mx-auto mt-40 relative group cursor-pointer text-sky-50  overflow-hidden h-16 w-64 rounded-md bg-sky-800 p-2 flex justify-center items-center font-extrabold">

                    <div className="absolute top-3 right-20 group-hover:top-12 group-hover:-right-12 z-10 w-40 h-40 rounded-full group-hover:scale-150 group-hover:opacity-50 duration-500 bg-sky-900"></div>
                    <div className="absolute top-3 right-20 group-hover:top-12 group-hover:-right-12 z-10 w-32 h-32 rounded-full group-hover:scale-150 group-hover:opacity-50 duration-500 bg-sky-800"></div>
                    <div className="absolute top-3 right-20 group-hover:top-12 group-hover:-right-12 z-10 w-24 h-24 rounded-full group-hover:scale-150 group-hover:opacity-50 duration-500 bg-sky-700"></div>
                    <div className="absolute top-3 right-20 group-hover:top-12 group-hover:-right-12 z-10 w-14 h-14 rounded-full group-hover:scale-150 group-hover:opacity-50 duration-500 bg-sky-600"></div>
                    <p className="z-10">Pay Now</p>
                </a>
            </div> */}
            {/* <div id="spinner" style={{ display: showSpinner ? 'block' : 'none' }} className="mt-3 text-center">
                    <div className="spinner-border" role="status" style={{ width: '5rem', height: '5rem' }}>
                        <span className="sr-only">Loading...</span>
                    </div>
                </div>
                <div id="result" className="jumbotron mt-3"></div> */}

            <Footer />
        </div>
    );
}

export default Report_choose_2008;
