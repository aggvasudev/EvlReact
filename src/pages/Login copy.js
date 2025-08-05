import React,{useState,useEffect} from "react";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
// import Logo from "../components/Logo";
import Logo from "../assets/logo.png";
import Captcha from "../assets/captcha.png";
import Map from "../assets/Logo_color.png";
import {  useNavigate } from "react-router-dom";
import Blueheader from '../components/Blueheader';

const Login = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");


  const [mobileNumber, setMobileNumber]=useState("");
  const [passsword,setPassword]=useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [firstValue,setFirstValue] = useState("");
  const [captchavalue,setCaptchaValue] = useState("");

  const [captcha,setCaptcha] = useState("");


  const [secondValue,setsecondValue] = useState("");

  const [labelemailmobile,setlabelemailmobile] = useState("");


  const [isInputVisible, setIsInputVisible] = useState(false);



  

  const handlemailmob =  (e) => {
    const value = e.target.value;

  

      setMobileNumber(value)
      setlabelemailmobile('')

    

  }
  
  const handlpassword =  (e) => {
    const value = e.target.value;
    setPassword(value)

    if(mobileNumber==null ||mobileNumber=='')
    {
      setlabelemailmobile('* email/mobile  not be null')
    }
    else{
      setlabelemailmobile('')

    }

  }

  
  const recaptcha=async() => {
    const myHeaders = new Headers();
  myHeaders.append("Cookie", "JSESSIONID=0F841F557F74CA258F597BCAF565BFE4");
  
  const requestOptions = {
    method: "GET",
    headers: myHeaders,
    redirect: "follow"
  };
  
  const response=await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/captcha/generate", requestOptions);
  const result = await response.json();
  console.log(result);
  
    setCaptcha(result.captchStore);
    console.log(captcha)
    setFirstValue(result.firstValue)
    setsecondValue(result.secondValue)
    // Set success message to be displayed in HTML
    setSuccessMessage(result.msg);
  
   
  
  
     };
  

  
     useEffect(() => {

      (async () => {
      const myHeaders = new Headers();
      myHeaders.append("Cookie", "JSESSIONID=0F841F557F74CA258F597BCAF565BFE4");
      
      const requestOptions = {
        method: "GET",
        headers: myHeaders,
        redirect: "follow"
      };
    
     const response=await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/captcha/generate", requestOptions);
  
  
  
  
  const result = await response.json();
  
  setFirstValue(result.firstValue);
  setsecondValue(result.secondValue);
  
  setCaptcha(result.secondValue);
  console.log(result);
  
  
        
    })()
  
       
      
      // This effect will be triggered whenever successMessage changes
      if (successMessage) {
        const timeoutId = setTimeout(() => {
          setSuccessMessage(""); // Clear the success message after 5 seconds
        }, 900);
  
        // Clear the timeout if the component unmounts or if successMessage changes
        return () => clearTimeout(timeoutId);
      }
    }, [successMessage]);  



  

  const login = async () => {

    
    if(mobileNumber==null || mobileNumber=='')
    {

      setlabelemailmobile("*  email/mobile  not be null");
      return
      

 // setlabelvalue("first name not be null")
    }

    try {
      const myHeaders = new Headers();
      myHeaders.append("Content-Type", "application/json");
      myHeaders.append("Cookie", "JSESSIONID=09EFDFCA0F4B13234EC4DE1BD60ACB2C");

      const raw = JSON.stringify({
        "email": "string",
        "mobileNUmber": mobileNumber,
        "otp":otp,
        "password": passsword,
        "firstValue":firstValue,
           "secondValue":secondValue,
          "captchaValue": captchavalue,
      });

      const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: raw,
        redirect: "follow",
      };

      const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/jp/ec/Login", requestOptions);
      const result = await response.json();

      if (result.status === 200) {
        sessionStorage.setItem("id", result.id);
        sessionStorage.setItem("firstName", result.firstName);
        sessionStorage.setItem("emailId", result.emailId);
        sessionStorage.setItem("mobileNumber", result.mobileNumber);
        navigate("/dashboard");
      } else {
        console.error("Error in login:", result.msg);
        alert(result.message); // Consider showing an error message to the user
      }
    } catch (error) {
      console.error(error);
      // Handle other errors (e.g., network issues)
      alert("An error occurred during login. Please try again.");
    }
  };



  const generateotp=async () => {
    try {
      const formdata = new FormData();
      formdata.append("req", mobileNumber);
  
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
      setSuccessMessage(result.msg);
      
       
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



  //   try {
  //     const formdata = new FormData();
  //     formdata.append("mobileNumber", mobileNumber);
  //     formdata.append("email", "email");
  //     formdata.append("password", passsword);
  
  //     const loginOptions = {
  //       method: "POST",
  //       body: formdata,
  //       headers: {
  //         // Make sure to set the correct Content-Type header
  //         // For FormData, it should be 'multipart/form-data'
  //         'Content-Type': "application/json",
  //       },
  //       redirect: "follow",
  //     };
  
  //     const response = await fetch(
  //       "http://localhost:8085/jp/ec/Login",
  //       loginOptions
  //     );
  
  //     if (!response.ok) {
  //       throw new Error(`HTTP error! Status: ${response.status}`);
  //     }
  
  //     const result = await response.json();
  //     console.log(result);
  
  //     if (result.status === 0) {
  //       setSuccessMessage("OTP generate successfull");
  //       // Redirect to "/dashboard" after successful login
  //       navigate("/dashboard");
  //     } else {
  //       console.error("Error in OTP generation:", result.msg);
  //       // Handle error
  //     }
  //   } catch (error) {
  //     console.error("Fetch error:", error);
  //     // Handle error
  //   }
  // };



  

  
  return (
    
    <div className="">
      <div className="">
        {/* assecibility header  */}
        <Blueheader />
        <div className="lg:flex sm:flex-col md:flex-row w-full min-h-[100vh] drop-shadow-2xl">
          <div className="lg:w-1/2 sm:w-full hidden rounded-lg md:rounded-none lg:flex justify-center">
            <img src={Map} alt="" srcset="" />
          </div>
          <div className="lg:w-1/2 sm:w-full bg-white rounded-lg md:rounded-none py-10">

            {/* Chief electoral logo  */}
            <div className="flex justify-center my-8 ">
              <div>
              <img className="w-20" src={Logo} alt="" srcset="" />
              </div>
              <div className="ms-3 leading-tight">
                <p className="text-left font-medium">मुख्य निर्वाचन अधिकारी, जम्मू एवं कश्मीर</p>
                <p className="text-left font-bold">Chief Electoral Officer, Jammu & Kashmir</p>
                <p className="text-left font-medium reporttemplate_1951 leading-loose">چیف الیکٹورل آفیسر، جموں و کشمیر</p>
              </div>
            </div>

            <h3 className="text-center font-bold text-2xl py-2">LOGIN</h3>
            <p className="text-center font-light text-sm">
              Enter your details to continue
            </p>
              <div className="w-full max-w-md mx-auto mb-2" >
            {/* <div className="lg:px-16 max-w-3xl mx-auto"> */}
              <div className="w-full max-w-md mx-auto mb-2">
                <div className="flex flex-col justify-center">
                  <p className="text-left">Enter your email or mobile number</p>
                  <input
                    type="text"
                    value={mobileNumber}
                    onChange={handlemailmob}
                    placeholder="Mobile/Email"
                    className="px-8  w-full border rounded py-2 text-gray-700 focus:outline-blue-900 border-orange-200"
                  />
                </div>
                
               < div className="text-left">
                <label className="text-red-600 text-sm">{labelemailmobile}</label>
                </div>
              </div>
              {/* </div> */}
                <div className="flex flex-col justify-center">
                  <p className="text-left">Enter your password</p>
                  <input
                   type="password"
                    value={passsword}
                    onChange={handlpassword}
                    placeholder="Password"
                    className="px-8 w-full border rounded py-2 text-gray-700 focus:outline-blue-900 border-orange-200"
                  />
                </div>
                
              <button>                        -- or --                    </button>

              <div className="w-full gap-x-3 flex max-w-md mx-auto mb-3" id="otpshow"> 
                <div className="w-1/3">
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="Enter OTP"
                    className="px-2 w-full border rounded py-2 text-gray-700 focus:outline-blue-900 border-orange-200"/>
                </div>
              <div className="w-2/3">
              <button  onClick={generateotp} className="relative border hover:border-sky-600 duration-500 group cursor-pointer text-sky-50  overflow-hidden h-10 w-full rounded-md bg-green-600 p-2 flex justify-center items-center font-semibold ">
                  <p className="z-10">Generate OTP</p>
              </button>
              
          {successMessage && (
        <div className="text-green-600 font-bold mt-4">
          {successMessage}
        </div>
      )}
              </div>
              </div>
              
              <div className="w-full max-w-md mx-auto mb-2 ">
                <p className="text-left">Enter Captcha</p>
              <div className="flex gap-3">
                <div className="w-full flex mx-auto mb-2 border-orange-200 border rounded-md text-centers justify-between items-center">
                <p className="mx-auto text-justify text-xl text-orange-700 font-bold">  {firstValue || "N/A"}</p>
                  <p className="mx-auto text-justify text-xl text-orange-700 font-bold">  + </p>
                  <p className="mx-auto text-justify text-xl text-orange-700 font-bold">  {secondValue || "N/A"}</p>
                  <p className="mx-auto text-justify text-xl text-orange-700 font-bold">  =</p>
                  <p className="mx-auto text-justify text-xl text-orange-700 font-bold">  ?</p>
                  <div className="flex h-full justify-center float-right">
                    <button onClick={recaptcha} className="relative border hover:border-sky-600 duration-500 group cursor-pointer text-sky-50  overflow-hidden h-10 w-full rounded-md bg-green-600 p-2 flex justify-center items-center font-semibold">
                      <a className="z-10">Refresh</a>
                    </button>
                  </div>
                </div>

                <div className="w-full max-w-md mx-auto mb-2">
                  <div className="flex flex-col justify-center">
                    {/* <p className='text-left'>OTP</p> */}
                    <input
                      type="number"
                      value={captchavalue}
                      onChange={(e) => setCaptchaValue(e.target.value)}
                      placeholder="Enter Captcha Here"
                      maxlength="6"
                      className="appearance-none px-2 w-full border rounded py-2 text-gray-700 focus:outline-blue-900 border-orange-200"
                    />
                  </div>
                </div>
              </div>
              </div>

              <div className="w-full max-w-md mx-auto mb-2 text-end">
              <button className="text-orange-500">
                  <Link to="/Forgotpassword" className="z-10">
                    Forgot Password
                  </Link>
                </button>
              </div>
              <div className="w-full max-w-md mb-2 mx-auto justify-center flex flex-col lg:flex-row mt-4">
      <button
        onClick={() => {
          login();
        }}
        className="relative border hover:border-sky-600 duration-500 group cursor-pointer text-sky-50  overflow-hidden h-10 w-full rounded-md bg-green-600 p-2 flex justify-center items-center font-bold "
      >
        Log in
      </button>
    </div>
            </div>
              {/* or divider  */}
            <div className="flex lg:px-16 md:my-4">
              <hr className="w-full m-auto border-t-2 border-gray-300" />
              <p className="mx-12">or</p>
              <hr className="w-full m-auto border-t-2 border-gray-300" />
            </div>
              <div className="">
                <p className="flex justify-center text-center pl-5">
                  Don't have an account?
                  <Link
                    className="text-red-600 font-semibold px-1"
                    to="/register">
                    Signup
                  </Link>
                </p>

              </div>
          </div>
        </div>
      </div>

      {/* </div> */}
      <footer className="py-1 w-full bg-dark-blue blue md:fixed none bottom-0">
        <p className="text-center h-full items-center justify-center text-white flex">
          Copyright 2024. All rights reserved.
        </p>
      </footer>
      {/* <Footer /> */}
    </div>
  );
};

export default Login;
