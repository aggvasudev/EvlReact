import React, { useState, useEffect } from 'react'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import Logo from '../components/Logo'
import Downloadicon from '../assets/eye.png'
import {  useNavigate } from "react-router-dom";
import CryptoJS from 'crypto-js';
import UserManual from '../components/UserManual'
// import Sidebar from './Sidebar'



function Dashboard() {
    const navigate = useNavigate();


    const [selectedDiv, setSelectedDiv] = useState('');
    //user manuual
    const [showManual, setShowManual] = useState('');

    const path = window.location.pathname;


   
        useEffect(() => {
          // Prevent back navigation by pushing a new state
          const handlePopState = () => {
            window.history.go(1); // Move forward one step in history
          };
      
          // Push a new entry into the history stack
          window.history.pushState(null, null, window.location.href);
      
          // Add event listener for the popstate event
          window.addEventListener('popstate', handlePopState);
      
          return () => {
            window.removeEventListener('popstate', handlePopState);
          };
        }, []);
    // window.onpopstate = function (event) {
    //     sessionStorage.removeItem("token");
    //     sessionStorage.removeItem("mobileNumber");
    //     localStorage.clear();
    //     sessionStorage.clear();
	// 	window.location.href = "/evl";
	// };

    var email;
    var full_name;
    var mobileNumber;

    sessionStorage.removeItem("purposedocs");
    mobileNumber=sessionStorage.getItem("mobileNumber")

    full_name= sessionStorage.getItem("firstName")
    email= sessionStorage.getItem("emailId");

    const [data, setData] = useState([]);
    const handleviewpdf = async (familyid) => {
        // Your logic here
    //    const encryptedFamilyId = encrypt(familyid);
        

        console.log(familyid);
        navigate(`/evl/ReportTemplate_1951_combine?familyId=${familyid}&currentUser=${mobileNumber}`);

    }


    const handleviewpdf1957 = async (familyid) => {
        // Your logic here
    //    const encryptedFamilyId = encrypt(familyid);
        

        console.log(familyid);
        navigate(`/evl/ReportTemplate_1957_urdu?familyId=${familyid}&currentUser=${mobileNumber}`);

    }

    const handleDropdownChange = async (event) => {
        const myHeaders = new Headers();
        myHeaders.append("Authorization",   "Bearer "+sessionStorage.getItem("token"));
        myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
        const selectedValue = event.target.value;
        setSelectedDiv(selectedValue);
			const formdata = new FormData();
            formdata.append("userId",sessionStorage.getItem("id") );
            formdata.append("year",selectedValue);
		  try {
			const requestOptions = {
			  method: "POST",
			  body: formdata,
              headers: myHeaders,
			  redirect: "follow"
			};
			const response = await fetch(
                "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/getvoterDetails",
			  requestOptions
			);
			const result = await response.json();
			setData(result);
		  } catch (error) {
			console.error(error);
		  }
        // setselectedTehsil(selectedValue);
    };
    
    
    //Aman's Code
    const handleviewpdf1971 = async (familyid) => {
        // Your logic here
    //    const encryptedFamilyId = encrypt(familyid);
        

        console.log(familyid);
        navigate(`/evl/ReportTemplate_1971_urdu?familyId=${familyid}&currentUser=${mobileNumber}`);

    }

    const handleviewpdf2008 = async (familyid) => {
        // Your logic here
    //    const encryptedFamilyId = encrypt(familyid);
        

        console.log(familyid);
        navigate(`/evl/ReportTemplate_2008?familyId=${familyid}&currentUser=${mobileNumber}`);

    }


  useEffect(() => {
    // This code will run when showManual changes
    console.log("The value of showManual has changed:", showManual);

    const value=sessionStorage.getItem("newuser")
    if(value==1)
    {
        setShowManual(1);
    }
    else{
        setShowManual(2);

    }
  });

    // user manual const 
     // Variable to control visibility (1: show, 0: hide)


    return (
        <div>
{/* <Sidebar /> */}
            <div className="pt-4 sm:ml-64 h-screen">
                
                <div className="p-4 relative border-2 border-gray-200 rounded-lg">
                    <div className="absolute right-0 top-0 rounded bg-gray-50 ">

                    </div>

                    <div className="pb-4 rounded bg-gray-50 ">
                        <p className="text-center font-medium">मुख्य निर्वाचन अधिकारी, जम्मू एवं कश्मीर</p>
                        <p className="text-2xl text-black">
                            Chief Electoral Officer J&K
                        </p>
                        <p className="text-lg reporttemplate_1951 mt-3">چیف الیکٹورل آفیسر، جموں و کشمیر</p>
                    </div>

                    <div className="py-2 my-2 flex flex-col md:flex-row gap-3 md:gap-0 justify-between rounded bg-gradient-to-r from-[#354DD8] via-[#1D309C] to-[#374CC8] px-6">
                    <p className="text-xl text-white">Name- <span>{full_name}</span> </p>
                        <p className="text-xl text-white">Registration ID- <span>{email}</span> </p>
                    </div>


                    <div className="sm:w-full flex flex-col justify-center bg-form-blue rounded-lg md:rounded-none">

                        <div className="w-full max-w-lg mx-auto mb-2">
                            <div className="flex justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600 w-1/2 flex items-center">
                                   
                                        <span> Select Year </span>
                                </p>

                                <select value={selectedDiv} onChange={handleDropdownChange} className="form-select px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" aria-label="Default select example">
                                <option selected>Select Year</option>
                                    <option value="1951">1951</option>
                                    <option value="1957">1957</option>
                                    <option value="1971">1971</option>
                                    <option value="2008">2008</option>
                                </select>
                            </div>
                        </div>
                        {/* year 1951  */}
                        {/* <!-- table section start  --> */}
                        <div style={{ display: selectedDiv === '1951' ? 'grid' : 'none' }} className="relative overflow-x-auto shadow-md sm:rounded-lg mt-4">
                            {/* <div><p className="text-xl text-black mb-2">Year-<span>1951</span> </p></div> */}
                            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                                <thead className="text-xs text-gray-700 uppercase dark:text-gray-400">
                                    <tr className="bg-gray-200 text-center">
                                        <th scope="col" className="px-3 py-3 ">
                                            Voter Sr.No
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Moholla/Setion
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            House No.
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Voter Name
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Father/Husband Name
                                        </th>
                                        <th scope="col" className="px-4 py-3 ">
                                            Age
                                        </th>
                                        <th scope="col" className="px-4 py-3 ">
                                            Religion
                                        </th>
                                        <th scope="col" className="px-4 py-3 ">
                                            purpose
                                        </th>

                                        <th scope="col" className="px-4 py-3 ">
                                            download
                                        </th>

                                    
                                    </tr>
                                </thead>
                                <tbody>
                    {data.map((detail, index) => (
                        <tr key={index} className="border-b border-gray-200 dark:border-gray-700 text-center">
                            <td className="px-3 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50">
                                {detail.sNo}
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                {detail.mohalla}
                            </td>
                            <td className="px-4 py-4 text-gray-700">
                                {detail.houseNo}
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                {detail.voterName}
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                {detail.parentName}
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                {detail.age}
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                {detail.religion}
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                {detail.purposeDocs}
                            </td>

                            <td className="px-6 py-4 text-gray-700">
                            <button onClick={() => handleviewpdf(detail.familyId)}>
        <img className='w-7 h-7' src={Downloadicon} />
    

                                </button>
                            </td>
                            
                        
                        </tr>
                    ))}
                </tbody>
                            </table>
                        </div>

                        {/* year 1957  */}
                        {/* <!-- table section start  --> */}
                        <div style={{ display: selectedDiv === '1957' ? 'grid' : 'none' }} className="relative overflow-x-auto shadow-md sm:rounded-lg mt-4">
                            {/* <div><p className="text-xl text-black mb-2">Year-<span>1957</span> </p></div> */}
                            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                                <thead className="text-xs text-gray-700 uppercase dark:text-gray-400">
                                    <tr className="bg-gray-200 text-center">
                                        <th scope="col" className="px-3 py-3 ">
                                            Voter Sr.No
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            House No.
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Voter Name
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Father / Husband/ Mother Name
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Gender
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Age
                                        </th>
                                        <th scope="col" className="px-4 py-3 ">
                                            Remarks
                                        </th>

                                        <th scope="col" className="px-4 py-3 ">
                                            purpose
                                        </th>

                                        <th scope="col" className="px-4 py-3 ">
                                            download
                                        </th>
                                    </tr>
                                </thead>
                                
                                <tbody>
                    {data.map((detail, index) => (
                        <tr key={index} className="border-b border-gray-200 dark:border-gray-700 text-center">
                            <td className="px-3 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50">
                                {detail.sNo}
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                {detail.mohalla}
                            </td>
                            <td className="px-4 py-4 text-gray-700">
                                {detail.houseNo}
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                {detail.voterName}
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                {detail.parentName}
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                {detail.age}
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                {detail.religion}
                            </td>
                            
                            <td className="px-6 py-4 text-gray-700">
                                {detail.purposeDocs}
                            </td>

                            <td className="px-6 py-4 text-gray-700">
                            <button onClick={() => handleviewpdf1957(detail.familyId)}>
        <img className='w-7 h-7' src={Downloadicon} />
    

                                </button>
                            </td>
                        
                        </tr>
                    ))}
                </tbody>
                         
                            </table>
                        </div>



                        {/* year 1971  */}
                        {/* <!-- table section start  --> */}
                        {/*Aman's code*/}
                        <div style={{ display: selectedDiv === '1971' ? 'grid' : 'none' }} className="relative overflow-x-auto shadow-md sm:rounded-lg mt-4">
                            {/* <div><p className="text-xl text-black mb-2">Year-<span>1971</span> </p></div> */}
                            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                                <thead className="text-xs text-gray-700 uppercase dark:text-gray-400">
                                    <tr className="bg-gray-200 text-center">
                                        <th scope="col" className="px-3 py-3 ">
                                            Voter Sr.No
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Moholla/Setion
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            House No.
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Voter Name
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Father/Husband Name
                                        </th>
                                        <th scope="col" className="px-4 py-3 ">
                                            Age
                                        </th>
                                        <th scope="col" className="px-4 py-3 ">
                                            Religion
                                        </th>
                                        <th scope="col" className="px-4 py-3 ">
                                            purpose
                                        </th>

                                        <th scope="col" className="px-4 py-3 ">
                                            download
                                        </th>

                                    
                                    </tr>
                                </thead>
                                <tbody>
                    {data.map((detail, index) => (
                        <tr key={index} className="border-b border-gray-200 dark:border-gray-700 text-center">
                            <td className="px-3 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50">
                                {detail.sNo}
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                {detail.mohalla}
                            </td>
                            <td className="px-4 py-4 text-gray-700">
                                {detail.houseNo}
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                {detail.voterName}
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                {detail.parentName}
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                {detail.age}
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                {detail.religion}
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                {detail.purposeDocs}
                            </td>

                            <td className="px-6 py-4 text-gray-700">
                            <button onClick={() => handleviewpdf1971(detail.familyId)}>
        <img className='w-7 h-7' src={Downloadicon} />
    

                                </button>
                            </td>
                            
                        
                        </tr>
                    ))}
                </tbody>
                            </table>
                        </div>
                        {/*
                        <div style={{ display: selectedDiv === 'GetVoterPay1971' ? 'grid' : 'none' }} className="relative overflow-x-auto shadow-md sm:rounded-lg mt-4">
                            {/* <div><p className="text-xl text-black mb-2">Year-<span>1971</span> </p></div> 
                            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                                <thead className="text-xs text-gray-700 uppercase dark:text-gray-400">
                                    <tr className="bg-gray-200 text-center">
                                        <th scope="col" className="px-3 py-3 ">
                                            Voter Sr.No
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            House No.
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Voter Name
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Father / Husband/ Mother Name
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Gender
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Age
                                        </th>
                                        <th scope="col" className="px-4 py-3 ">
                                            Remarks
                                        </th>

                                        <th scope="col" className="px-6 py-3">
                                            Select
                                        </th>
                                    </tr>
                                </thead>
                                  
                                <tbody>
                    {data.map((detail, index) => (
                        <tr key={index} className="border-b border-gray-200 dark:border-gray-700 text-center">
                            <td className="px-3 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50">
                                {detail.sNo}
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                {detail.mohalla}
                            </td>
                            <td className="px-4 py-4 text-gray-700">
                                {detail.houseNo}
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                {detail.voterName}
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                {detail.parentName}
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                {detail.age}
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                {detail.religion}
                            </td>
                            
                            
                        
                        </tr>
                    ))}
                </tbody>
                            </table>
                        </div>*/}



                       
                        {/* year 2008  */}

                        {/* <!-- table section start  --> */}
                        <div style={{ display: selectedDiv === '2008' ? 'grid' : 'none' }} className="relative overflow-x-auto shadow-md sm:rounded-lg mt-4">
                            {/* <div><p className="text-xl text-black mb-2">Year-<span>2008</span> </p></div> */}
                            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                                <thead className="text-xs text-gray-700 uppercase dark:text-gray-400">
                                    <tr className="bg-gray-200 text-center">
                                        <th scope="col" className="px-3 py-3 ">
                                            Voter Sr.No
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Moholla/Setion
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            House No.
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Voter Name
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Father/Husband Name
                                        </th>
                                        <th scope="col" className="px-4 py-3 ">
                                            Age
                                         </th>
                                        <th scope="col" className="px-4 py-3 ">
                                            Religion
                                        </th>
                                        <th scope="col" className="px-4 py-3 ">
                                            purpose
                                        </th>

                                        <th scope="col" className="px-4 py-3 ">
                                            download
                                        </th>

                                    
                                    </tr>
                                </thead>
                                <tbody>
                    {data.map((detail, index) => (
                        <tr key={index} className="border-b border-gray-200 dark:border-gray-700 text-center">
                            <td className="px-3 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50">
                                {detail.sNo}
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                {detail.mohalla}
                            </td>
                            <td className="px-4 py-4 text-gray-700">
                                {detail.houseNo}
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                {detail.voterName}
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                {detail.parentName}
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                {detail.age}
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                {detail.religion}
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                {detail.purposeDocs}
                            </td>

                            <td className="px-6 py-4 text-gray-700">
                            <button onClick={() => handleviewpdf2008(detail.familyId)}>
        <img className='w-7 h-7' src={Downloadicon} />
    

                                </button>
                            </td>
                            
                        
                        </tr>
                    ))}
                </tbody>
                            </table>
                        </div>


                       

                    </div>



                    {/* <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-4">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase dark:text-gray-400">
                        <tr className="bg-gray-200 text-center">
                            <th scope="col" className="px-3 py-3 ">
                                S.No
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Year
                            </th>
                            <th scope="col" className="px-6 py-3 ">
                                District
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Tehsil/Municipality
                            </th>
                            <th scope="col" className="px-4 py-3">
                                Assembly Constituency
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Patwar Halqa
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Moholla/Mozza
                            </th>
                            <th scope="col" className="px-4 py-3 ">
                                Ward No.
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Voter Name
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Parental Name
                            </th>
                            <th scope="col" className="px-6 py-3">
                                House No.
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Action
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b border-gray-200 dark:border-gray-700 text-center">
                            <th scope="row" className="px-3 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50  ">
                                1
                            </th>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700 ">
                                1951
                            </td>
                           
                            <td className="px-4 py-4 text-gray-700">
                                Srinagar
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                Srinagar
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                Srinagar
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                Mehboob Colony
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                Mehboob Colony
                            </td>
                            <td className="px-4 py-4 bg-gray-50 text-gray-700">
                                14
                            </td>
                            <td className="px-4 py-4 text-gray-700">
                                Imran Khan
                            </td>
                            <td className="px-4 py-4 text-gray-700">
                                Aijaz Khan
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                50/221
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                <a href="#" className="p-4"><i className="fa-solid fa-download"></i></a>
                            </td>
                        </tr>
                        <tr className="border-b border-gray-200 dark:border-gray-700 text-center">
                            <th scope="row" className="px-3 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50  ">
                                1
                            </th>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700 ">
                                1951
                            </td>
                           
                            <td className="px-4 py-4 text-gray-700">
                                Srinagar
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                Srinagar
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                Srinagar
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                Mehboob Colony
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                Mehboob Colony
                            </td>
                            <td className="px-4 py-4 bg-gray-50 text-gray-700">
                                14
                            </td>
                            <td className="px-4 py-4 text-gray-700">
                                Imran Khan
                            </td>
                            <td className="px-4 py-4 text-gray-700">
                                Aijaz Khan
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                50/221
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                <a href="#" className="p-4"><i className="fa-solid fa-download"></i></a>
                            </td>
                        </tr>
                        <tr className="border-b border-gray-200 dark:border-gray-700 text-center">
                            <th scope="row" className="px-3 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50  ">
                                1
                            </th>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700 ">
                                1951
                            </td>
                           
                            <td className="px-4 py-4 text-gray-700">
                                Srinagar
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                Srinagar
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                Srinagar
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                Mehboob Colony
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                Mehboob Colony
                            </td>
                            <td className="px-4 py-4 bg-gray-50 text-gray-700">
                                14
                            </td>
                            <td className="px-4 py-4 text-gray-700">
                                Imran Khan
                            </td>
                            <td className="px-4 py-4 text-gray-700">
                                Aijaz Khan
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                                50/221
                            </td>
                            <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                <a href="#" className="p-4"><i className="fa-solid fa-download"></i></a>
                            </td>
                        </tr>

                    </tbody>
                </table>
            </div> */}



                </div>
                <Footer />
            </div>
            {showManual === 1 && <UserManual onClose={() => setShowManual(0)} />}
        </div>
    )
}

export default Dashboard