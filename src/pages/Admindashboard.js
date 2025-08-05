import React, { useState, useEffect } from 'react';
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import Logo from '../components/Logo'
// import main from '../assets/JS/main';
import { useNavigate } from 'react-router-dom'; // Correctly import useNavigate
import { FaUsers } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { IoMdWallet } from "react-icons/io";
import { FaUserCircle } from "react-icons/fa";
import { IoIosSettings } from "react-icons/io";
import { IoNotifications } from "react-icons/io5";
import { FaCheck } from "react-icons/fa";




function Admindashboard() {

   
    const usercount=  sessionStorage.getItem("userCount")
    const votercount=  sessionStorage.getItem("voterCount")
    const [userData, setuserData] = useState([]);

    const mobileNumber = sessionStorage.getItem("userCount")

    const navigate = useNavigate();

    useEffect(() => {
        // Check if mobileNumber is null
        if (mobileNumber == null) {
            navigate('/evl');  // Redirect to '/evl' if mobileNumber is not set
        }
    }, [mobileNumber, navigate]);  // Dependencies: mobileNumber and navigate

    

     
    const userGenerated = async (e) => {
        // e.preventDefault();
        navigate('/evl/Adminregistereduser');  
    }
    
    const familyGenerated = async (e) => {
        // e.preventDefault();
        navigate('/evl/Adminreport');  
    }

    const handleNext = async (e) => {
        // e.preventDefault();
        navigate('/evl/Paymenthistory');  
    }

    const maxCount = Math.max(...userData.map(item => parseInt(item.countExtracted)));
    const minCount = Math.min(...userData.map(item => parseInt(item.countExtracted)));


    useEffect(() => {

        (async () => {
             const myHeaders = new Headers();
        myHeaders.append("Cookie", "JSESSIONID=0F841F557F74CA258F597BCAF565BFE4");
    
        const requestOptions = {
          method: "POST",
          headers: myHeaders,
          redirect: "follow"
        }
        // const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/userDetails", requestOptions);

        const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/extractedHistory", requestOptions);
        const result = await response.json();
        console.log(result);
    
        setuserData(result);
      
      })()
        // Set success message to be displayed in HTML
      }, []);
    
  
      const [cancelPaymentstotal, setcancelPaymentstotal] = useState('');
      const [succestotalPayment, setsuccestotalPayment] = useState('');
  
  
  
      
      useEffect(() => {
         
        (async () => {
            const myHeaders = new Headers();
       myHeaders.append("Cookie", "JSESSIONID=0F841F557F74CA258F597BCAF565BFE4");
   
       const requestOptions = {
         method: "POST",
         headers: myHeaders,
         redirect: "follow"
       }
              const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/paymentdata", requestOptions);
              const result = await response.json();
              console.log(result);
        
              setsuccestotalPayment(result.paymentSuccess);
              setcancelPaymentstotal(result.paymentcancel);
           
        
        })()
        // Set success message to be displayed in HTML
      }, []);




    
    return (
        <div className="p-4 sm:ml-72">
            <nav className="block w-full max-w-full bg-gray-900  text-white shadow-none rounded-xl transition-all px-3 py-2">
                <div className="flex flex-col-reverse justify-between gap-6 md:flex-row md:items-center">
                    <div className="capitalize">
                        <nav aria-label="breadcrumb" className="w-max">
                            <ol className="flex flex-wrap items-center w-full bg-opacity-60 rounded-md bg-transparent p-0 transition-all">
                                <li className="flex items-center text-blue-gray-900 antialiased font-sans text-sm font-normal leading-normal cursor-pointer transition-colors duration-300 hover:text-light-blue-500">
                                <Link to="/evl/" >
                                        <p className="block antialiased font-sans text-sm leading-normal text-gray-50 font-normal opacity-50 transition-all hover:text-blue-500 hover:opacity-100">dashboard</p>
                                    </Link>
                                    <span className="text-gray-100 text-sm antialiased font-sans font-normal leading-normal mx-2 pointer-events-none select-none">/</span>
                                </li>
                                <li className="flex items-center text-white antialiased font-sans text-sm font-normal leading-normal cursor-pointer transition-colors duration-300 hover:text-blue-500">
                                    <p className="block antialiased font-sans text-sm leading-normal text-blue-gray-900 font-normal">home</p>
                                </li>
                            </ol>
                        </nav>
                    </div>
                    <div className="flex items-center">
                        {/* navbar toggle btn  */}
                        <button data-drawer-target="default-sidebar" data-drawer-toggle="default-sidebar" aria-controls="default-sidebar" type="button" class="inline-flex items-center p-2 me-3 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600">
                            <span class="sr-only">Open sidebar</span>
                            <svg class="w-6 h-6" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                <path clip-rule="evenodd" fill-rule="evenodd" d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"></path>
                            </svg>
                        </button>

                        <div className="mr-auto md:mr-4 md:w-56">
                            <div className="relative w-full min-w-[200px] h-10">
                                <input className="peer w-full h-full bg-gray-100 text-gray-700 font-sans font-normal outline outline-0 focus:outline-0 disabled:bg-blue-gray-50 disabled:border-0 transition-all placeholder-shown:border placeholder-shown:border-blue-gray-200 placeholder-shown:border-t-blue-gray-200 border focus:border-2 border-t-transparent focus:border-t-transparent text-sm px-3 py-2.5 rounded-[7px] border-blue-gray-200 focus:border-blue-500" placeholder=" " />
                                <label className="flex w-full h-full select-none pointer-events-none absolute left-0 font-normal peer-placeholder-shown:text-gray-500 leading-tight peer-focus:leading-tight peer-disabled:text-transparent peer-disabled:peer-placeholder-shown:text-blue-gray-500 transition-all -top-1.5 peer-placeholder-shown:text-sm text-[11px] peer-focus:text-[11px] before:content[' '] before:block before:box-border before:w-2.5 before:h-1.5 before:mt-[6.5px] before:mr-1 peer-placeholder-shown:before:border-transparent before:rounded-tl-md before:border-t peer-focus:before:border-t-2 before:border-l peer-focus:before:border-l-2 before:pointer-events-none before:transition-all peer-disabled:before:border-transparent after:content[' '] after:block after:flex-grow after:box-border after:w-2.5 after:h-1.5 after:mt-[6.5px] after:ml-1 peer-placeholder-shown:after:border-transparent after:rounded-tr-md after:border-t peer-focus:after:border-t-2 after:border-r peer-focus:after:border-r-2 after:pointer-events-none after:transition-all peer-disabled:after:border-transparent peer-placeholder-shown:leading-[3.75] text-blue-gray-400 peer-focus:text-blue-500 before:border-blue-gray-200 peer-focus:before:border-blue-500 after:border-blue-gray-200 peer-focus:after:border-blue-500">Type here</label>
                            </div>
                        </div>



                        <Link to="/evl/Adminlogin2" >
                            <button className="middle none font-sans font-bold center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-blue-gray-500/10 active:bg-blue-gray-500/30 hidden items-center gap-1 px-4 xl:flex" type="button">
                            <FaUserCircle size={17} className="mr-1 text-white"/>Sign In </button>
                            <button className="relative middle none font-sans font-medium text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none w-10 max-w-[40px] h-10 max-h-[40px] rounded-lg text-xs text-white hover:bg-blue-gray-500/10 active:bg-blue-gray-500/30 grid xl:hidden" type="button">
                                <span className="absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2 text-white">
                                <IoIosSettings size={17} className=""  />
                                </span>
                            </button>
                        </Link>
                        <button className="relative middle none font-sans font-medium text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none w-10 max-w-[40px] h-10 max-h-[40px] rounded-lg text-xs text-gray-500 hover:bg-blue-gray-500/10 active:bg-blue-gray-500/30" type="button">
                            <span className="absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2 text-whites">
                            <IoIosSettings size={17} className="text-white" />
                            </span>
                        </button>
                        <button aria-expanded="false" aria-haspopup="menu" id=":r2:" className="relative middle none font-sans font-medium text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none w-10 max-w-[40px] h-10 max-h-[40px] rounded-lg text-xs text-white hover:bg-blue-gray-500/10 active:bg-blue-gray-500/30" type="button">
                            <span className="absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2">
                                <IoNotifications size={20} />
                            </span>
                        </button>
                    </div>
                </div>
            </nav>

            <div className="mt-12">
                <div className="mb-12 grid gap-y-10 gap-x-6 md:grid-cols-3 xl:grid-cols-3">
                    <div className="relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md">
                        <div className="bg-clip-border mx-4 rounded-xl overflow-hidden bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-blue-500/40 shadow-lg absolute -mt-4 grid h-16 w-16 place-items-center">
                        <FaUsers size={30} />
                        </div>
                        <button onClick={userGenerated}>
                        <div className="p-4 text-right">
                            <p className="block antialiased font-sans text-sm leading-normal font-medium text-black">Registered Users</p>
                            <h4 className="block antialiased tracking-normal font-sans text-2xl font-semibold leading-snug text-blue-gray-900">{usercount}</h4>
                        </div>
                        </button>
                        {/* <div className="border-t border-blue-gray-50 p-4">
                            <p className="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600">
                                <strong className="text-green-500">+55%</strong>&nbsp;than last week
                            </p>
                        </div> */}
                    </div>

                    {/* 2nd box  */}
                    <div className="relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md">
                        <div className="bg-clip-border mx-4 rounded-xl overflow-hidden bg-gradient-to-tr from-pink-600 to-pink-400 text-white shadow-pink-500/40 shadow-lg absolute -mt-4 grid h-16 w-16 place-items-center">
                        <FaUser size={24} />
                        </div>
                        <button onClick={familyGenerated}>
                        <div className="p-4 text-right">
                            <p className="block antialiased font-sans text-sm leading-normal font-medium text-black">Total list generated</p>
                            <h4 className="block antialiased tracking-normal font-sans text-2xl font-semibold leading-snug text-blue-gray-900">{votercount}</h4>
                        </div>
                        </button>
                        {/* <div className="border-t border-blue-gray-50 p-4">
                            <p className="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600">
                                <strong className="text-green-500">+3%</strong>&nbsp;than last month
                            </p>
                        </div> */}
                    </div>

                    {/* 3rd box  */}
                    <div className="relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md">
                        <div className="bg-clip-border mx-4 rounded-xl overflow-hidden bg-gradient-to-tr from-green-600 to-green-400 text-white shadow-green-500/40 shadow-lg absolute -mt-4 grid h-16 w-16 place-items-center">
                        <IoMdWallet size={30} />
                        </div>
                        <button onClick={handleNext}>
                        <div className="p-4 text-right">
                            <p className="block antialiased font-sans text-sm leading-normal font-medium text-black">Total payment received</p>
                            
                            <h4 className="block antialiased tracking-normal font-sans text-2xl font-semibold leading-snug text-blue-gray-900">{succestotalPayment}</h4>
                        </div>
                        
                        </button>
                        {/* <div className="border-t border-blue-gray-50 p-4">
                            <p className="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600">
                                <strong className="text-red-500">-2%</strong>&nbsp;than yesterday
                            </p>
                        </div> */}
                    </div>

                    {/* 4th box  */}
                    {/* <div className="relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md">
                        <div className="bg-clip-border mx-4 rounded-xl overflow-hidden bg-gradient-to-tr from-orange-600 to-orange-400 text-white shadow-orange-500/40 shadow-lg absolute -mt-4 grid h-16 w-16 place-items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-6 h-6 text-white">
                                <path d="M18.375 2.25c-1.035 0-1.875.84-1.875 1.875v15.75c0 1.035.84 1.875 1.875 1.875h.75c1.035 0 1.875-.84 1.875-1.875V4.125c0-1.036-.84-1.875-1.875-1.875h-.75zM9.75 8.625c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-.75a1.875 1.875 0 01-1.875-1.875V8.625zM3 13.125c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v6.75c0 1.035-.84 1.875-1.875 1.875h-.75A1.875 1.875 0 013 19.875v-6.75z"></path>
                            </svg>
                        </div>
                        <div className="p-4 text-right">
                            <p className="block antialiased font-sans text-sm leading-normal font-normal text-blue-gray-600">Sales</p>
                            <h4 className="block antialiased tracking-normal font-sans text-2xl font-semibold leading-snug text-blue-gray-900">$103,430</h4>
                        </div>
                        <div className="border-t border-blue-gray-50 p-4">
                            <p className="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600">
                                <strong className="text-green-500">+5%</strong>&nbsp;than yesterday
                            </p>
                        </div>
                    </div> */}
                </div>


               

                <div className="mb-4 grid grid-cols-1 gap-6 xl:grid-cols-2">
                    <div className="relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md overflow-hidden xl:col-span-2">
                        <div className="relative bg-clip-border overflow-hidden bg-gradient-to-tr from-blue-600 to-blue-400 text-gray-700 shadow-none m-0 flex items-center justify-between p-3">
                            <div>
                                <h6 className="block antialiased tracking-normal font-sans text-base font-semibold leading-relaxed text-white mb-1">Extracted Data</h6>
                                
                            </div>
                            <p className="antialiased font-sans text-sm leading-normal flex items-center gap-1 font-normal text-white">
                            <FaCheck />
                                    <strong>30 done</strong> this month
                                </p>
                            <button aria-expanded="false" aria-haspopup="menu" id=":r5:" className="relative middle none font-sans font-medium text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none w-8 max-w-[32px] h-8 max-h-[32px] rounded-lg text-xs text-blue-gray-500 hover:bg-blue-gray-500/10 active:bg-blue-gray-500/30" type="button">
                                <span className="absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="currenColor" viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-white">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z"></path>
                                    </svg>
                                </span>
                            </button>
                        </div>
                        <div className="relative overflow-x-auto px-0 pt-0 pb-0">
                            <table className="w-full leading-normal ">
        {/* Table headers */}
        <thead>
          <tr>
            <th className="px-2 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Sr No.
            </th>
            <th className="px-2 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
             Extracted By
             </th>
            <th className="px-2 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Number of Extract
            </th>
             <th className="px-2 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Mobile_Number
            </th>
            {/* <th className="px-2 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Registration Date
            </th>  */}
          </tr>
        </thead>
        {/* Table body */}
        <tbody>
  {/* Render rows for the current page */}
  {userData.map((item, index) => (
    <tr 
      key={index} 
      className={`text-left ${parseInt(item.countExtracted) === maxCount ? 'text-red-600' : 
                  parseInt(item.countExtracted) === minCount ? 'text-[#23bc23]' : 'bg-white'}`}>  
      <td className="px-2 py-2 border-b border-gray-200 text-sm">{index + 1}</td>
      <td className="px-2 py-2 border-b border-gray-200 text-sm">{item.username}</td>
      <td className="px-2 py-2 border-b border-gray-200 text-sm">{item.countExtracted}</td>
      <td className="px-2 py-2 border-b border-gray-200 text-sm">{item.mobileNumber}</td>
      {/* <td className="px-2 py-2 border-b border-gray-200 text-sm">{item.udf}</td> */}
    </tr>
  ))}
</tbody>
      </table>

                        </div>
                    </div>
                </div>
            </div>
            {/* <div className="text-blue-gray-600">
                <footer className="py-2">
                    <div className="flex w-full flex-wrap items-center justify-center gap-6 px-2 md:justify-between">
                        <p className="block antialiased font-sans text-sm leading-normal font-normal text-inherit">sample text </p>
                        <ul className="flex items-center gap-4">
                            <li>
                                <a href="#" target="_blank" className="block antialiased font-sans text-sm leading-normal py-0.5 px-1 font-normal text-inherit transition-colors hover:text-blue-500">Creative Tim</a>
                            </li>
                            <li>
                                <a href="#" target="_blank" className="block antialiased font-sans text-sm leading-normal py-0.5 px-1 font-normal text-inherit transition-colors hover:text-blue-500">About Us</a>
                            </li>
                            <li>
                                <a href="#" target="_blank" className="block antialiased font-sans text-sm leading-normal py-0.5 px-1 font-normal text-inherit transition-colors hover:text-blue-500">Blog</a>
                            </li>
                            <li>
                                <a href="#" target="_blank" className="block antialiased font-sans text-sm leading-normal py-0.5 px-1 font-normal text-inherit transition-colors hover:text-blue-500">License</a>
                            </li>
                        </ul>
                    </div>
                    
                </footer>
            </div> */}
        </div>
    )
}

export default Admindashboard