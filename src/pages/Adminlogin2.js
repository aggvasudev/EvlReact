import React, { useState,useEffect } from 'react'
// import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import Logo from '../components/Logo'
import {  useNavigate } from "react-router-dom";


const Adminlogin2 = () => {

    const [firstValue,setFirstValue] = useState("");
  const [captchavalue,setCaptchaValue] = useState("");

  const [captcha,setCaptcha] = useState("");
  

  const [mobileNumber, setMobileNumber]=useState("");
  const [passsword,setPassword]=useState("");


  const [secondValue,setsecondValue] = useState("");

  const navigate = useNavigate();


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
  
  const adminlogin=async() => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Cookie", "JSESSIONID=A3606D0AC1FB46FBD0C0BE8EE4C6DBAA");
    
    const raw = JSON.stringify({
      "mobileNumber": mobileNumber,
      "password": passsword,
      "firstValue": firstValue,
      "secondValue": secondValue,
      "captchaValue": captchavalue
    });
    
    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };
    
    const response = await fetch(
      "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/loginAdmin",
      requestOptions
    );


    const result = await response.json();
    console.log("okk")
    console.log(result)

    sessionStorage.setItem("mobileNumber",mobileNumber)

    
    sessionStorage.setItem("mobileNumbertoken",mobileNumber)

    sessionStorage.setItem("userCount",result.countUser);

    sessionStorage.setItem("totalammount",result.totalammount);

    sessionStorage.setItem("voterCount",result.countVoter);

    if (result.status === 200) {
      
  navigate("/evl/Admindashboard");
    
    }
    alert(result.message)
  
     };

  
  const recaptcha=async() => {
    const myHeaders = new Headers();
  //myHeaders.append("Cookie", "JSESSIONID=0F841F557F74CA258F597BCAF565BFE4");
  
  const requestOptions = {
    method: "GET",
    headers: myHeaders,
    redirect: "follow"
  };
  
  const response=await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/generate", requestOptions);
  const result = await response.json();
  console.log(result);
  
    setCaptcha(result.captchStore);
    console.log(captcha)
    setFirstValue(result.firstValue)
    setsecondValue(result.secondValue)
    // Set success message to be displayed in HTML
     };
     const handleMobileNumberChange = (e) => {
      setMobileNumber(e.target.value);
    }

    useEffect(() => {

      (async () => {
           const myHeaders = new Headers();
      myHeaders.append("Cookie", "JSESSIONID=0F841F557F74CA258F597BCAF565BFE4");
  
      const requestOptions = {
        method: "GET",
        headers: myHeaders,
        redirect: "follow"
      }
      const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/generate", requestOptions);
      const result = await response.json();
      console.log(result);
  
      setCaptcha(result.captchStore);
      console.log(captcha)
      setFirstValue(result.firstValue)
      setsecondValue(result.secondValue)
    })()
      // Set success message to be displayed in HTML
    }, []);
  


    const handlePasswordChange = (e) => {
      setPassword(e.target.value);
    }
     return (
      <>
      <div className="bg-white min-h-screen flex justify-center items-center" 
         style={{ backgroundImage: 'url(https://img.freepik.com/free-photo/abstract-luxury-gradient-blue-background-smooth-dark-blue-with-black-vignette-studio-banner_1258-87853.jpg?t=st=1727945145~exp=1727948745~hmac=fe5828bdf9ed4d68c0f978a7186d7f946377e21f8b1ccce808902b987aae7acd&w=740)',backgroundRepeat: 'no-repeat', backgroundSize:'cover' }}>

          
          <div className="grid grid-cols-2 max-w-4xl mx-auto items-center justify-center shadow-xl text-center border border-gray-200 rounded-md">
              <div className="bg-blue-100 p-10 h-full flex flex-col justify-center rounded-l-md">
                  <div className="flex justify-center items-center">
                  <Logo />
                  </div>
                  <p className="text-black mt-4">मुख्य निर्वाचन अधिकारी, जम्मू एवं कश्मीर</p>
                  <p className="font-medium text-black text-lg">Chief Electoral Officer, Jammu & Kashmir</p>
                  <p className="font-medium reporttemplate_1951 leading-loose">چیف الیکٹورل آفیسر، جموں و کشمیر</p>
              </div>
              <div className="bg-gray-50 p-6 h-full rounded-r-md">
                  <h3 className="text-2xl font-medium text-orange-500">Admin Sign In</h3>
                  <p>Enter your User Id and password to Sign In.</p>

                  <div  className="text-left mt-5">
                      <div className="relative">
                          <input 
                              value={mobileNumber} 
                                onChange={handleMobileNumberChange} 
                              id="username" 
                              className="block border rounded-md px-2.5 pb-2.5 pt-5 w-full text-sm text-gray-900 bg-gray-50 dark:bg-gray-700 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" 
                              placeholder=" " />
                          <label htmlFor="username" className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] start-2.5 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4">
                              User ID
                          </label>
                      </div>

                      <div className="relative mt-5">
                          <input 
                              type="password" 
                             
                               value={passsword}  
                               onChange={handlePasswordChange}
                              id="passwords" 
                              className="block border rounded-md px-2.5 pb-2.5 pt-5 w-full text-sm text-gray-900 bg-gray-50 dark:bg-gray-700 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" 
                              placeholder=" " />
                          <label htmlFor="password" className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] start-2.5 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4">
                              Password
                          </label>
                      </div>

                      <div className="w-full flex mx-auto mb-2 mt-5 border-orange-200 border rounded-md text-centers justify-between items-center">
                <p className="mx-auto text-justify text-xl text-orange-700 font-bold">  {firstValue }</p>
                <p className="mx-auto text-justify text-xl text-orange-700 font-bold">  + </p>
                <p className="mx-auto text-justify text-xl text-orange-700 font-bold">  {secondValue }</p>
                <p className="mx-auto text-justify text-xl text-orange-700 font-bold">  =</p>
                <p className="mx-auto text-justify text-xl text-orange-700 font-bold">  ?</p>
                <div className="flex h-full justify-center float-right">
                  <button onClick={recaptcha} className="relative border hover:border-sky-600 duration-500 group cursor-pointer text-sky-50 overflow-hidden h-10 w-full rounded-md bg-green-600 p-2 flex justify-center items-center font-extrabold">
                    <a className="z-10">Refresh</a>
                  </button>
                </div>
              </div>

                      <div className="relative mt-5">
                          <input 
                              type="number"
                              value={captchavalue}
                              onChange={(e) => setCaptchaValue(e.target.value)}
                              id="password" 
                              className="block border rounded-md px-2.5 pb-2.5 pt-5 w-full text-sm text-gray-900 bg-gray-50 dark:bg-gray-700 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" 
                              placeholder=" " />
                          <label htmlFor="password" className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] start-2.5 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4">
                              Enter Captcha Here
                          </label>
                      </div>
                      </div>
            <button
              onClick={() => {
                adminlogin();
              }}
              className="align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 rounded-lg bg-gray-900 text-white shadow-md shadow-gray-900/10 hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none block w-full mt-6" fullWidth>
              Sign In
            </button>
          </div>
        </div>
        
        </div>
      </>
    );
  }

export default Adminlogin2  