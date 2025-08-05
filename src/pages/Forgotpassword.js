import React, { useState, useEffect } from 'react'
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
// import Logo from "../components/Logo";
import Logo from "../assets/logo.png";
import Captcha from "../assets/captcha.png";
import Map from "../assets/Logo_color.png";
import {  useNavigate } from "react-router-dom";
import Blueheader from '../components/Blueheader';


const Forgotpassword = () => {

  const [successMessage, setSuccessMessage] = useState("");

  const [requestinput, setRequestinput] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confmpassword, setConfmPassword] = useState("");
  const navigate = useNavigate();



  const resetpass=async () =>
  {
    try {
      
      const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");

const raw = JSON.stringify({
  "mobileNumber":requestinput,
  "password": password,
  "otp": otp,
  "confirmPassword": confmpassword
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

// const result =''
// const response =''




const response = await fetch(
  "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/jp/ec/resetPassword",
  requestOptions
);
const result = await response.json();

  
  //await response.json();
  console.log("okk")
  console.log(result)


  console.log("dheg",response)

  
   if(result.status===200)
   {
    navigate("/login");
   }

   alert(result.msg);
   


    } catch (error) {
      
    }

  } 

const generateotp=async () => {
  try {
    const formdata = new FormData();
    formdata.append("req", requestinput);

    const requestOptions = {
      method: "POST",
      body: formdata,
      redirect: "follow",
    };

    const response = await fetch(
      "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/jp/ec/resetpasOtpgenerate",
      requestOptions
    );


    const result = await response.json();
    console.log("okk")
    console.log(result)

    if (result.status === 200) {
      alert( result.msg)
      console.log("okkggfgf")
      console.log("OTP generated successfull", result.otp);


      
      // Set success message to be displayed in HTML
    setSuccessMessage("otp send success");
    
     
      // Update the state or perform other actions
    //  setOtpGenerated(true);
    } else  if(result.status === 401){
      //alert( result.msg)
      setSuccessMessage(result.msg);

      console.error(result.msg);

     
      // Handle error
    }
  } catch (error) {
    console.error("Fetch error:", error);
    // Handle error
  }
};
useEffect(() => {
if (successMessage) {
  const timeoutId = setTimeout(() => {
    setSuccessMessage(""); // Clear the success message after 5 seconds
  }, 900);

  // Clear the timeout if the component unmounts or if successMessage changes
  return () => clearTimeout(timeoutId);
}
}, [successMessage]);


  return (
    <div className="">
      <div className="">
        {/* assecibility header  */}
        <Blueheader />
        <div className="lg:flex sm:flex-col md:flex-row w-full h-screen drop-shadow-2xl">
          <div className="lg:w-3/5 sm:w-full rounded-lg md:rounded-none flex justify-center">
            <img src={Map} alt="" srcset="" />
          </div>
          <div className="lg:w-2/3 sm:w-full bg-white rounded-lg md:rounded-none">

            {/* Chief electoral logo  */}
            <div className="flex justify-center md:my-8 ">
              <div>
              <img className="w-20" src={Logo} alt="" srcset="" />
              </div>
              <div className="ms-3 leading-tight">
                <p className="text-left font-medium">मुख्य निर्वाचन अधिकारी, जम्मू एवं कश्मीर</p>
                <p className="text-left font-bold">Chief electoral officer, Jammu & Kashmir</p>
                <p className="text-left font-medium reporttemplate_1951 leading-loose">چیف الیکٹورل آفیسر، جموں و کشمیر</p>
              </div>
            </div>

            <h3 className="text-center font-bold text-2xl py-2">Forgot Password</h3>
            <p className="text-center font-light text-sm mb-5">
              Enter your details to continue
            </p>
            <div className="pb-10 lg:px-16 max-w-3xl mx-auto">
               {/* enter the mobile  */}
            <div className="w-full max-w-md mx-auto mb-3">
                <div className="flex flex-col justify-center">
                  {/* <p className='text-left'>Password</p> */}
                  <input
                    type="text"
                    placeholder="Enter your Mobile/Email ID"
                    value={requestinput}
                    onChange={(e) => setRequestinput(e.target.value)}
                    className="px-2 w-full border rounded py-2 text-gray-700 focus:outline-blue-900 border-orange-200"
                  />
                </div>
              </div>

            {/* otp input field  */}
              <div className="w-full gap-x-3 flex max-w-md mx-auto mb-3">
                <div className="w-1/3">
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="Enter OTP"
                    className="px-2 w-full border rounded py-2 text-gray-700 focus:outline-blue-900 border-orange-200"/>
                </div>
              <div className="w-2/3">
              <button  onClick={generateotp} className="relative border hover:border-sky-600 duration-500 group cursor-pointer text-sky-50  overflow-hidden h-10 w-full rounded-md bg-green-600 p-2 flex justify-center items-center font-bold ">
                  <p className="z-10">Generate OTP</p>
              </button>
              
          {successMessage && (
        <div className="text-green-600 font-bold mt-4">
          {successMessage}
        </div>
      )}
              </div>
              </div>

            {/* new password  */}
              <div className="w-full max-w-md mx-auto mb-3">
                <div className="flex flex-col justify-center">
                  {/* <p className='text-left'>Password</p> */}
                  <input
                    type="text"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter new password"
                    className="px-2 w-full border rounded py-2 text-gray-700 focus:outline-blue-900 border-orange-200"
                  />
                </div>
              </div>

              {/* confirm password  */}
              <div className="w-full max-w-md mx-auto mb-3">
                <div className="flex flex-col justify-center">
                  <input
                    type="password"
                    value={confmpassword}
                    onChange={(e) => setConfmPassword(e.target.value)}
                    placeholder="Confirm new password"
                    className="px-2 w-full border rounded py-2 text-gray-700 focus:outline-blue-900 border-orange-200"
                  />
                </div>
              </div>

              <div className="w-full max-w-md mb-2 mx-auto justify-center flex flex-col lg:flex-row mt-4">
              <button onClick={resetpass} className="relative border hover:border-sky-600 duration-500 group cursor-pointer text-sky-50  overflow-hidden h-10 w-full rounded-md bg-hov-orange p-2 flex justify-center items-center font-bold ">
                  <p className="z-10">Reset Password</p>
                </button>                
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* </div> */}
      <footer className="py-1 w-full bg-dark-blue blue md:absolute none bottom-0">
        <p className="text-center h-full items-center justify-center text-white flex">
          Copyright 2024. All rights reserved.
        </p>
      </footer>
      {/* <Footer /> */}
    </div>
  );
};

export default Forgotpassword;
