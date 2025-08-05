import React, { useState,useEffect } from 'react';
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import Logo from '../components/Logo'
// import main from '../assets/JS/main';
import { FaUserCircle } from "react-icons/fa";
import { IoIosSettings } from "react-icons/io";
import { IoNotifications } from "react-icons/io5";


function AdminChangePassword() {
    const [labelpass, setLabelpass] = useState('');


    const [labelcnfmpass, setLabelcnfmpass] = useState('');

    const [passsword, setPasssword] = useState('');
    const [cnfmpasssword, setCnfmpasssword] = useState('');
    
    const handlepasswordChange = (e)=>
        {
            setPasssword(e.target.value);
            setLabelpass()
        }


        
        const handleCnfmpasswordChange = async(e)=>
            {
                if(passsword==null || passsword==undefined || passsword=="")
                    {
                        setLabelpass('password not be null')
                    }
                setCnfmpasssword(e.target.value);
             
            }

            

            
  const passswordChange=async() => {


    
    const raw = JSON.stringify({

        "mobileNumber" :sessionStorage.getItem('mobileNumber'),
        "password" : passsword,
        "confirmPassword" :cnfmpasssword
  
      });
  
		  try {
			const requestOptions = {
			  method: "POST",
			  body: raw,
            //   headers: myHeaders,
            headers: {
                "Content-Type": "application/json",
              },
			  redirect: "follow"
			};
			const response = await fetch(
			  "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/passwordReset",
			  requestOptions
			);
			const result = await response.json();
			//setData(result);
            alert(result.msg)
            setCnfmpasssword('')
            setPasssword('')

		  } catch (error) {
			console.error(error);
		  }
       

  }


    return (
        <div className="p-4 sm:ml-72">
            <nav className="block w-full max-w-full bg-gray-900  text-white shadow-none rounded-xl transition-all px-3 py-2">
                <div className="flex flex-col-reverse justify-between gap-6 md:flex-row md:items-center">
                    <div className="capitalize">
                        <nav aria-label="breadcrumb" className="w-max">
                            <ol className="flex flex-wrap items-center w-full bg-opacity-60 rounded-md bg-transparent p-0 transition-all">
                                <li className="flex items-center text-blue-gray-900 antialiased font-sans text-sm font-normal leading-normal cursor-pointer transition-colors duration-300 hover:text-light-blue-500">
                                    <a href="#">
                                        <p className="block antialiased font-sans text-sm leading-normal text-gray-50 font-normal opacity-50 transition-all hover:text-blue-500 hover:opacity-100">dashboard</p>
                                    </a>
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



                        <a href="https://ceoelection-oldelectoralroll.jk.gov.in/evl/adminLogin2">
                            <button className="middle none font-sans font-bold center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-blue-gray-500/10 active:bg-blue-gray-500/30 hidden items-center gap-1 px-4 xl:flex" type="button">
                            <FaUserCircle size={17} className="mr-1 text-white"/>Sign In </button>
                            <button className="relative middle none font-sans font-medium text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none w-10 max-w-[40px] h-10 max-h-[40px] rounded-lg text-xs text-white hover:bg-blue-gray-500/10 active:bg-blue-gray-500/30 grid xl:hidden" type="button">
                                <span className="absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2 text-white">
                                <IoIosSettings size={17} className=""  />
                                </span>
                            </button>
                        </a>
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

            <div className="container max-w-full mx-auto py-24 px-6">
  <div className="font-sans">
  <div className="max-w-md mx-auto px-6">
    <div className="relative flex flex-wrap">
      <div className="w-full relative bg-white py-4 px-5 rounded-md shadow-md">
        <div className="">
          <div className="text-center font-semibold text-gray-700 text-2xl">
            Change Password
          </div>
         
          <div className="mt-2">
            <div className="mx-auto max-w-lg">
              <div className="py-2 text-left">
                <span className="px-1 text-sm text-gray-600">Password</span>
                <input placeholder="" type="passsword"  value={passsword}   onChange={handlepasswordChange}
                  className="text-md block px-3 py-2 rounded-lg w-full 
                bg-white border-2 border-gray-300 placeholder-gray-600 shadow-md focus:placeholder-gray-500 focus:bg-white focus:border-gray-600 focus:outline-none" />
              </div>
              <div className="text-left">
                      <label className="text-red-600 text-sm">{labelpass}</label>
                        </div>
              <div className="py-2 text-left">
                <span className="px-1 text-sm text-gray-600">Confirm Password</span>
                <div className="relative">
                  <input placeholder="" type="password"value={cnfmpasssword}   onChange={handleCnfmpasswordChange} className="text-md block px-3 py-2 rounded-lg w-full 
                bg-white border-2 border-gray-300 placeholder-gray-600 shadow-md
                focus:placeholder-gray-500
                focus:bg-white 
                focus:border-gray-600  
                focus:outline-none" />
                  
                </div>
              </div>
            
                <button onClick={() => {
                passswordChange();
              }} className="middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-md py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center justify-center gap-4 px-4 capitalize my-2">
                Reset Password
              </button>
            </div>
          </div>
       
        </div>
      </div>
    </div>
  </div>
</div>
</div>

            
     </div>
    )
}

export default AdminChangePassword