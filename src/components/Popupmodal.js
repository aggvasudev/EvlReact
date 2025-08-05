import React, { useState, useRef, useEffect } from 'react';

import { useNavigate } from "react-router-dom";
import refresh from '../assets/Logos/refresh-svgrepo-com.svg'
import samplePDF1 from "../pages/sample.pdf";
import Logo from '../assets/logo.png'
import {
  Button,
  Dialog,
  DialogFooter,
} from "@material-tailwind/react";
import LoadingComponent from './LoadingComponent'


export function DialogDefault() {

  const [step, setStep] = useState(0);
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(true);
  const [showDataForm, setshowDataForm] = useState(false);
  const [selecteddoc, setSelecteddoc] = useState('');
  const [open, setOpen] = React.useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState(false);
  const [firstValue, setFirstValue] = useState("");
  const [docValue, setdocValue] = useState("");
  const [captchavalue, setCaptchaValue] = useState("");
  const [labelemail, setlabelemail] = useState("");
  const [labelname, setlabelname] = useState("");
  const [labelmobile, setlabelmobile] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [secondValue, setsecondValue] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [labelvalue, setlabelvalue] = useState("");
  const [labecaptcha, setlabelcaptcha] = useState("");
  const [labelotp, setlabelotp] = useState("");
  const [lastName, setLastName] = useState("");
  const [labellastname, setlabellastname] = useState("");
  const [labelmobileNumber, setlabelmobileNumber] = useState("");
  const [labeldocNumber, setlabeldocNumber] = useState("");
  const [labeldocoption, setlabeldocoption] = useState("");

  const [newuser, setNewuser] = useState("");
  const [labelerror, setlabelerror] = useState("");


  // setMobileNumber(sessionStorage.getItem("mobileNumber"))



  const [showError, setShowError] = useState(false);

  useEffect(() => {
    if (labelerror) {
      setShowError(true);
      const timer = setTimeout(() => {
        setShowError(false);
      }, 5000);
      return () => clearTimeout(timer); // Cleanup the timer
    }
  }, [labelerror]);


  // otp input function 
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef([]);

  const handleInputChange = (index, event) => {
    const value = event.target.value;
    if (/^\d$/.test(value) || value === '') {
      const newDigits = [...digits];
      newDigits[index] = value;
      setDigits(newDigits);

      if (value !== "" && index < inputRefs.current.length - 1) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  const handleBackspace = (index, event) => {
    if (event.key === 'Backspace' && digits[index] === '' && index > 0) {
      event.preventDefault();

      const newDigits = [...digits];
      newDigits[index - 1] = '';
      setDigits(newDigits);

      inputRefs.current[index - 1].focus();
    } else if (event.key === 'Delete' && digits[index] === '' && index < digits.length - 1) {
      event.preventDefault();

      const newDigits = [...digits];
      newDigits[index + 1] = '';
      setDigits(newDigits);

      inputRefs.current[index].focus();
    }
  };
  const handleOpen = () => {
    setOpen(!open);
    if (open === false) {
      setShowForm(true);
    }
  }

  const handleChange = (e) => {
    setPhoneNumber(e.target.value);
    setError(false); // Reset error when input changes
  };
  const handleConfirmClick = async () => {
    // Validate phone number
    if (phoneNumber.length !== 10 || !/^\d+$/.test(phoneNumber)) {
      setError(true);
      return;
    }
    try {
      const formdata = new FormData();
      formdata.append("mobile", phoneNumber);


      const requestOptions = {
        method: "POST",
        body: formdata,
        redirect: "follow",
      };

      const response = await fetch(
        "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/generateOtp",
        requestOptions
      );


      const result = await response.json();
      console.log("okk")
      console.log(result)

      if (result.status === 0) {
        //   alert( result.msg)
        console.log("")
        console.log("OTP generated successfull", result.otp)
        // sessionStorage.setItem("mobileNumber", phoneNumber);


        setStep(1);
        return;

        // Update the state or perform other actions
        //  setOtpGenerated(true);
      } 
      else if (result.status === 400) {
        //alert( result.msg)

       
       setlabelerror(result.msg);

        // Handle error
      }
      else if (result.status === 401) {
        //alert( result.msg)

        console.error(result.msg);


        // Handle error
      }
    } catch (error) {
      console.error("Fetch error:", error);
      // Handle error
    }
    // // Hide the form
    // setShowForm(false);






    // // Hide the form
    // setShowForm(false);
  };


  const startProcess = () => {

    setIsLoading(true);
    // Simulate an asynchronous process
    setTimeout(() => {
      setIsLoading(false);
    }, 5000); // Simulate a 2-second process
  };




  const [loading, setLoading] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const handleConfirmClickotp = async () => {
    setLoading(true);

    try {
      const myHeaders = new Headers();
      myHeaders.append("Cookie", "JSESSIONID=09EFDFCA0F4B13234EC4DE1BD60ACB2C");

      const formdata = new FormData();
      formdata.append("mobileNUmber", phoneNumber);
      formdata.append("Otp", digits);

      sessionStorage.setItem("otp", digits);

      const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: formdata,
        redirect: "follow"
      };

      const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/verifyotp", requestOptions);

      // sessionStorage.setItem("mobileNumber", phoneNumber);

      // if (!response.ok) {
      //   throw new Error(`HTTP error! Status: ${response.status}`);

      // }

      const result = await response.json();
      console.log(result);

      if (result.status === 404) {
        alert(result.msg);
      }

      if (result.status === 1) {
        sessionStorage.setItem("mobileNumber", phoneNumber);

        console.log("okkggfgf");
        setMobileNumber(sessionStorage.getItem("mobileNumber"));
        setStep(2);
      } else if (result.status === 200) {
        console.error("Error in OTP generation:", result.msg);
        sessionStorage.setItem("mobileNumber", phoneNumber);
        sessionStorage.setItem("token", result.token);


        sessionStorage.setItem("id", result.userid);
        sessionStorage.setItem("firstName", result.firstName);
        sessionStorage.setItem("emailId", result.emailId);
        console.log("Logged")
       // navigate("/evl/dashboard");
       //add 
       navigate("/evl/get-voter-id");   // line no.254

        // startProcess();
        // setTimeout(() => {
        //   window.location.reload();
        // }, 500);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  // after OTP Data fields 
  const handleDataForm = () => {

    setshowDataForm(!open);
    // const showDataForm = showDataForm
    if (showDataForm === false) {
      setShowForm(true);
      setshowDataForm(true);

    }


  }




  useEffect(() => {

    (async () => {
      const myHeaders = new Headers();
      myHeaders.append("Cookie", "JSESSIONID=0F841F557F74CA258F597BCAF565BFE4");

      const requestOptions = {
        method: "GET",
        headers: myHeaders,
        redirect: "follow"
      };

      const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/generate", requestOptions);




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



  const recaptcha = async () => {
    const myHeaders = new Headers();
    myHeaders.append("Cookie", "JSESSIONID=0F841F557F74CA258F597BCAF565BFE4");

    const requestOptions = {
      method: "GET",
      headers: myHeaders,
      redirect: "follow"
    };

    const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/generate", requestOptions);
    const result = await response.json();
    console.log(result);

    setCaptcha(result.captchStore);
    console.log(captcha)
    setFirstValue(result.firstValue)
    setsecondValue(result.secondValue)
    // Set success message to be displayed in HTML
    setSuccessMessage(result.msg);




  };



  const signup = async () => {


    if (username == null || username == '') {
      setlabelname("* first name not be null")
    }

    //   if(lastName==null || lastName=='')
    //   {
    // setlabellastname(" *lastName name not be null")
    //   }
    if (mobileNumber == null || mobileNumber == '') {
      setlabelmobileNumber("* mobileNumber name not be null")
    }

    if (email == null || email == '') {
      setlabelemail('* email not be null')
    }

    else {

      const regex = /^[a-zA-Z0-9_+&*-]+(?:\.[a-zA-Z0-9_+&*-]+)*@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,7}$/;

      if (regex.test(email)) {
        setEmail(email);
        setlabelemail('');

      } else {
        setlabelemail('* email not valid.');
        return
      }




      setlabelemail('')

    }

    if (captchavalue == null || captchavalue == '') {
      setlabelcaptcha("* captcha not be null")
    }
    else {
      setlabelcaptcha("")

    }

    if (selecteddoc == null || selecteddoc == '') {
      setlabeldocoption("* select purpose of DOC.")
      return
    }


    if (selecteddoc === 'Passport') {

      if (!isNaN(docValue)) {
        // value is a number
        console.log("The value is a number");
        if (docValue.length === 12) {
          setlabeldocNumber()

        }
        else {
          setlabeldocNumber("* Passport number only 12 digit.")
          return

        }

      } else {
        // value is not a number
        setlabeldocNumber("* Passport require number.")
        return
      }


    }


    if (!docValue) {
      setlabeldocNumber("*  require field.")
    }


    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Cookie", "JSESSIONID=09EFDFCA0F4B13234EC4DE1BD60ACB2C");

    const formData = new FormData();

    const raw = JSON.stringify({

      "firstName": username,
      "lastName": lastName,
      "mobileNumber": mobileNumber,
      "emailId": email,
      "firstValue": firstValue,
      "captchaValue": captchavalue,
      "idProof": selecteddoc,
      "documentValue": docValue,
      "role": "user",
      "secondValue": secondValue,
      "otp": sessionStorage.getItem("otp")

    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/signUpnew", requestOptions);



    // if (!response.ok) {


    //   throw new Error(`HTTP error! Status: ${response.status}`);
    // }


    const result = await response.json();
    console.log(result);

    if (result.status != 200) {
    //  alert(result.message)
      setlabelerror(result.message)
     return;
    }
    if (!response.ok) {
    //  setlabelerror(result.message)
     // alert(result.message)
     // setlabelerror(result.message);
      // throw new Error(`HTTP error! Status: ${response.status}`);
    }

    if (result.status === 200) {
      console.log("okkggfgf")
      sessionStorage.setItem("token", result.token);

      sessionStorage.setItem("newuser", 1);


      //console.log(captcha)
      // Set success message to be displayed in HTML
      setSuccessMessage(result.msg);
      sessionStorage.setItem("id", result.userid);
      sessionStorage.setItem("firstName", result.firstName);
      sessionStorage.setItem("emailId", result.emailId);
      sessionStorage.setItem("mobileNumber", result.mobileNumber);
    //  navigate("/evl/dashboard");
    //add
    navigate("/evl/get-voter-id"); //line no.508

      window.location.reload();

      // 
    } else {
      //alert(result.message)
      console.error("Error in OTP generation:", result.msg);
      //alert(result.msg)
      setSuccessMessage(result.msg);
      // Handle error
    }


  };

  const handlemob = (e) => {
    const value = e.target.value;

    setMobileNumber(value)
    setMobileNumber(value)
    if (username == null || username == '') {
      setlabelname("* first name not be null")
    }
  }



  const handleusernameChange = (e) => {
    const value = e.target.value;
    setlabelname();
    //setlabellastname();

    setUserName(value);


    const regex = /^[a-zA-Z\s]*$/;

    if (regex.test(value)) {
      setUserName(value);
      setlabelname('');
    } else {
      setlabelname('* Only characters are allowed.');
    }
  };

  const handlelastnameChange = (e) => {
    const value = e.target.value;


    setlabelvalue()
    setLastName(value);
    setlabellastname();
    console.log(lastName);



    const regex = /^[a-zA-Z\s]*$/;

    if (regex.test(value)) {
      setLastName(value);
      setlabellastname('');
    } else {
      setlabellastname('* Only characters are allowed.');
    }


    if (username == null || username == '') {

      setlabelname("* first name not be null");


      // setlabelvalue("first name not be null")
    }


  };



  const handledoc = (event) => {
    setSelecteddoc(event.target.value);
    setlabeldocoption("")
    setdocValue('');

    console.log(selecteddoc);


  }

  const handlemail = (e) => {

    const value = e.target.value;
    console.log(lastName);
    setEmail(value)


    const regex = /^[a-zA-Z0-9_+&*-]+(?:\.[a-zA-Z0-9_+&*-]+)*@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,7}$/;

    if (regex.test(value)) {
      setEmail(value);
      setlabelemail('');

    } else {
      setlabelemail('* email not valid.');
    }

  }




  const handledocnumberchage = (e) => {
    const value = e.target.value;
    setlabeldocNumber("");

    setdocValue(value)
    if (selecteddoc == null || selecteddoc == '') {
      setlabeldocoption("* select purpose of DOC.")
    }

    if (selecteddoc === 'Passport') {

      if (!isNaN(value)) {
        // value is a number
        console.log("The value is a number");
        if (value.length === 12) {
          setlabeldocNumber()
        }
        else {
          setlabeldocNumber("* Passport number only 12 digit.")

        }

      }
    }

    if (selecteddoc === 'Pan Card') {
      const regex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
      setlabeldocNumber()

      if (regex.test(value)) {
        console.log("The value matches the PAN Card pattern");
        // Additional validation logic if needed
      } else {
        setlabeldocNumber("* Invalid PAN Card format.");
      }
    }



    //driving LIC
    if (selecteddoc === 'Driving Licence') {
      setlabeldocNumber()

      const regex = /^(([A-Z]{2}[0-9]{2})( )|([A-Z]{2}-[0-9]{2}))((19|20)[0-9][0-9])[0-9]{7}$/;
      if (regex.test(value)) {
        console.log("The value matches the regex pattern");
        if (value.length === 12) {
          setlabeldocNumber();
        } else {
          setlabeldocNumber("* Driving number should be exactly 12 digits.");
        }
      } else {
        setlabeldocNumber("* Invalid driving license number format.");
      }
    }

    //EPIC Number

    if (selecteddoc === 'EPIC Number') {
      setlabeldocNumber()
      const regex = /^[A-Z]{2}[0-9A-Z]+[A-Z]$/;

      if (regex.test(value)) {
        console.log("The value matches the EPIC number pattern");
        // Additional validation logic if needed
      } else {
        setlabeldocNumber("* Invalid EPIC number format.");
      }
    }

  }

  // popup modal using GPT 
  const [showPopup, setShowPopup] = useState(false);

  const handleLoginClick = () => {
    setStep(0);
    setShowPopup(true);
  };


  const handleCancelLogout = () => {
    setStep(0);
    setShowPopup(false);
  };



  // resend otp function 
  const [counter, setCounter] = useState(60);
  const [isDisabled, setIsDisabled] = useState(true);

  useEffect(() => {
    if (isDisabled) {
      const timer = setInterval(() => {
        setCounter((prevCounter) => prevCounter - 1);
      }, 1000);

      return () => clearInterval(timer);
    } else {
      setCounter(60); // Reset counter when enabled
    }
  }, [isDisabled]);

  useEffect(() => {
    if (counter === 0) {
      setIsDisabled(false);
    }
  }, [counter]);

  const handleResendClick = () => {
    setIsDisabled(true);
    setCounter(60);
    handleConfirmClick();

  };

  // on enter press clisk submit 
  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      document.getElementById('myButton').click();
    }
    // handleConfirmClick();
  };

  return (
    <>
      <Button onClick={handleLoginClick} className="bg-[#fff] border-2 border-[#959595] rounded-lg text-black px-6 py-2 text-base hover:border-[#000] cursor-pointer transition my-auto">
        Login
        <span className='reporttemplate_1951 ml-2'>لوگ اِن 
        </span>
      </Button>

      {showPopup && (
        <div className="popupmodal fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
          <div outsideClick={false} className='lg:w-full max-w-6xl text-left'>
            {/* <!-- component --> */}
            <div className="w-full flex bg-blue-100 rounded-2xl">
              {/* <!-- Col --> */}
              <div className="w-full my-auto h-ful hidden lg:block lg:w-2/5 bg-cover rounded-l-lg">
                {/* <!-- Chief electoral logo  --> */}
                <div className="">
                  <div>



                    <img className="w-32 mx-auto" src={Logo} alt="" srcset="" />
                  </div>
                  <div className="mt-5 leading-normal text-center">
                    <p className="font-medium">मुख्य निर्वाचन अधिकारी, जम्मू एवं कश्मीर</p>
                    <p className="font-bold">Chief Electoral Officer, Jammu & Kashmir</p>
                    <p className="font-medium reporttemplate_1951 leading-loose">چیف الیکٹورل آفیسر، جموں و کشمیر</p>
                  </div>
                </div>
                {/* <img className="h-full" src={image} /> */}
              </div>
              {/* <!-- Col --> */}
              <div className=" w-full lg:w-3/5 ml-0 overflow-hidden">
                <div className="">

                  {step === 0 ? (
                    <div className="w-full bg-white p-5 rounded-lg lg:rounded-l-none">
                      <h3 className="pt-4 text-2xl text-center capitalize">Welcome to the SAROVER portal <br></br> <span className='reporttemplate_1951 text-base'>ای وی ل پورٹل میں آپکا خیر مقدم ہے </span></h3>
                      <div className="px-8 pt-6 pb-8 mb-4 bg-white rounded">
                            <div className="text-left">
                              <label className="text-red-600 text-sm">{labelerror}</label>
                            </div>
                        <div className="mb-4">
                          <label for="phone-input" className="block mb-2 text-sm font-medium text-gray-900 ">Enter your phone number below: <span className='reporttemplate_1951'>نیچے اپنا موبائل نمبر درجہ کریں</span></label>
                          <div className="relative">
                            <div className="absolute inset-y-0 start-0 top-0 flex items-center ps-3.5 pointer-events-none">
                              <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 19 18">
                                <path d="M18 13.446a3.02 3.02 0 0 0-.946-1.985l-1.4-1.4a3.054 3.054 0 0 0-4.218 0l-.7.7a.983.983 0 0 1-1.39 0l-2.1-2.1a.983.983 0 0 1 0-1.389l.7-.7a2.98 2.98 0 0 0 0-4.217l-1.4-1.4a2.824 2.824 0 0 0-4.218 0c-3.619 3.619-3 8.229 1.752 12.979C6.785 16.639 9.45 18 11.912 18a7.175 7.175 0 0 0 5.139-2.325A2.9 2.9 0 0 0 18 13.446Z" />
                              </svg>
                            </div>
                            <input
                              type="text"
                              id="phone-input"
                              aria-describedby="helper-text-explanation"
                              className={`bg-gray-50 border ${error ? 'border-red-500' : 'border-gray-300'} text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 p-2.5  `}
                              placeholder="+91 9876543210"
                              value={phoneNumber}
                              onChange={handleChange}
                              maxLength={10}
                              onKeyPress={handleKeyPress}
                            />
                          </div>
                          {error && (
                            <p className="text-red-600 font-medium text-sm">Please enter a valid <b>Mobile Number</b></p>
                          )}
                        </div>
                        <div className="mb-6 gap-5 flex">
                          <Button className="bg-gray-300 hover:bg-gray-400 text-black py-2 px-4 rounded" onClick={handleCancelLogout}>
                            Cancel  <span className='reporttemplate_1951'>منسوخ</span>
                          </Button>
                          <Button id="myButton" className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded" onClick={handleConfirmClick}>
                            Confirm  <span className='reporttemplate_1951'>تصدیق کریں</span>
                          </Button>
                        </div>
                        <hr className="mb-6 border-t" />

                        <div>
                          <p className="text-gray-500 leading-tight"> Click <a className='font-bold text-black hover:underline' href={samplePDF1} target="_blank"
                            rel="noreferrer">
                            HERE
                          </a> to download the user manual on how to operate the portal.</p>
                          <p className="text-gray-500 leading-tight reporttemplate_1951 mt-2">دبایں <a className='font-bold text-black hover:underline' href={samplePDF1} target="_blank"
                            rel="noreferrer">
                            یہاں
                          </a> پورٹل کے متلعق جانکاری کےلے یوسر مینول ڈاون لوڈ کرے</p>
                        </div>

                      </div>
                    </div>
                  ) : step === 1 ? (
                    <div className="w-full bg-white p-5 rounded-lg lg:rounded-l-none">
                      <h3 className="pt-4 text-2xl text-center capitalize">Welcome to the SAROVER portal <br></br> <span className='reporttemplate_1951 text-base'>ای وی ل پورٹل میں آپکا خیر مقدم ہے </span></h3>
                      <div className="px-8 pt-6 pb-8 mb-4 bg-white rounded">
                        <div className="mb-4">
                          <label className="block mb-2 text-sm font-medium text-gray-900 ">Enter the OTP to continue <span className='reporttemplate_1951'>جاری رکھنے کے لے او تی پی درجہ کریں </span></label>
                          <div className='flex gap-5'>
                            {digits.map((digit, index) => (
                              <input
                                className='text-gray-900 text-sm rounded-lg font-semibold text-center focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5'
                                key={index}
                                ref={(el) => (inputRefs.current[index] = el)}
                                type="text"
                                value={digit}
                                maxLength={1}
                                onChange={(e) => handleInputChange(index, e)}
                                onKeyDown={(e) => handleBackspace(index, e)}
                                onKeyPress={handleKeyPress}
                              />
                            ))}
                          </div>

                        </div>
                        <div className="mb-6 gap-5 flex">
                          <Button className="bg-gray-300 hover:bg-gray-400 text-black py-2 px-2 sm:px-4 rounded" onClick={handleCancelLogout}>
                            Cancel <span className='reporttemplate_1951'>منسوخ</span>
                          </Button>
                          <Button id="myButton" className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-2 sm:px-4 rounded" onClick={handleConfirmClickotp}>
                            Submit <span className='reporttemplate_1951'>جمع کریں </span>
                          </Button>

                          <button className='text-nowrap reporttemplate_1951 text-sm' onClick={handleResendClick} disabled={isDisabled}>
                            {isDisabled ? `Resend OTP in ${counter}s` : 'Resend OTP او ٹی پی دوبارہ بھیجیں '}
                          </button>
                        </div>
                        <hr className="mb-6 border-t" />

                        <div>
                          <p className="text-gray-500 leading-tight"> Click  <a className='font-bold text-black hover:underline' href={samplePDF1} target="_blank"
                            rel="noreferrer">
                            HERE
                          </a> to download the user manual on how to operate the portal.</p>
                          <p className="text-gray-500 leading-tight reporttemplate_1951 mt-2">دبایں <a className='font-bold text-black hover:underline' href={samplePDF1} target="_blank"
                            rel="noreferrer">
                            یہاں
                          </a> پورٹل کے متلعق جانکاری کےلے یوسر مینول ڈاون لوڈ کرے</p>
                        </div>

                      </div>
                    </div>
                  ) : step === 2 ? (

                    <div className="w-full bg-white p-5 rounded-lg lg:rounded-l-none">
                   {showError && (
                      <div className="text-center mb-4">
                      <label className="text-red-600 text-center">{labelerror}</label>
                      </div>

                      )}
                      <h3 className="pt-4 text-2xl text-center capitalize">Welcome to the SAROVER portal <br></br> <span className='reporttemplate_1951 text-base'>ای وی ایل پورٹل پر آپکا خیر مقدم ہیں</span></h3>
                      <div className="px-8 pt-6 pb-8 mb-4 bg-white rounded">
                        <div className="grid gap-6 mb-6 md:grid-cols-2">
                          <div>
                            <label for="first_name" className="block mb-2 text-sm font-medium text-gray-900 "><span className='text-red-600'>*</span>First name <span className='reporttemplate_1951'>پہلا نام </span></label>
                            <input value={username}
                              onChange={handleusernameChange} type="text" id="first_name" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 " placeholder="Enter First Name" required />
                            <div className="text-left">
                              <label className="text-red-600 text-sm">{labelname}</label>
                            </div>

                          </div>
                          <div>
                            <label for="last_name" className="block mb-2 text-sm font-medium text-gray-900 ">Last name <span className='reporttemplate_1951'>آخری نام</span></label>
                            <input value={lastName}
                              onChange={handlelastnameChange} type="text" id="last_name" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 " placeholder="Enter Last Name" required />

                            <div className="text-left">
                              <label className="text-red-600 text-sm">{labellastname}</label>
                            </div>
                          </div>
                          <div>
                            <label className="block mb-2 text-sm font-medium text-gray-900 "><span className='text-red-600'>*</span>Email <span className='reporttemplate_1951'>ای  میل</span></label>
                            <input type="text"
                              value={email} onChange={handlemail} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 " placeholder="Enter Email Address" required />
                            <div className="text-left">
                              <label className="text-red-600 text-sm">{labelemail}</label>
                            </div>
                          </div>
                          <div>
                            <label className="block mb-2 text-sm font-medium text-gray-900 ">Mobile Number <span className='reporttemplate_1951'>موبائل نمبر </span></label>
                            <input maxLength="10" value={mobileNumber}
                              type="number"
                              placeholder="Mobile number"

                              onChange={handlemob} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
                          </div>
                          {/* <div>
                                            <label for="phone"  className="block mb-2 text-sm font-medium text-gray-900 ">Phone number</label>
                                            <input type="tel" id="phone"  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 " placeholder="123-45-678" pattern="[0-9]{3}-[0-9]{2}-[0-9]{3}" required />
                                        </div> */}
                          <div>
                            <label className="block mb-2 text-sm font-medium text-gray-900 "><span className='text-red-600'>*</span>Document Type <span className='reporttemplate_1951'>دستاویز قسم</span></label>



                            <select value={selecteddoc} onChange={handledoc} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 ">
                              <option selected>--Select--</option>
                              {/* <option>Aadhar Card</option> */}
                              <option>Passport</option>
                              <option>Driving Licence</option>
                              <option>EPIC Number</option>
                              <option>Pan Card</option>
                            </select>

                            <div className="text-left">
                              <label className="text-red-600 text-sm">{labeldocoption}</label>
                            </div>
                          </div>
                          <div>
                            <label className="block mb-2 text-sm font-medium text-gray-900 reporttemplate_1951">{selecteddoc || "Document Number دستاویز نمبر"}</label>
                            <input value={docValue}
                              onChange={handledocnumberchage} type="text" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 " placeholder="" required />
                            <div className="text-left">
                              <label className="text-red-600 text-sm">{labeldocNumber}</label>
                            </div>
                          </div>


                        </div>
                        <div className='flex gap-5'>


                          <div className="w-1/3 flex mx-auto mb-2 bg-gray-50 border border-gray-300 rounded-lg text-centers justify-between items-center">
                            <p className="mx-auto text-justify text-xl text-orange-700 font-bold">  {firstValue  }</p>
                            <p className="mx-auto text-justify text-xl text-orange-700 font-bold">  + </p>
                            <p className="mx-auto text-justify text-xl text-orange-700 font-bold">  {secondValue  }</p>
                            <p className="mx-auto text-justify text-xl text-orange-700 font-bold">  =</p>
                            <p className="mx-auto text-justify text-xl text-orange-700 font-bold">  ?</p>
                            <div className="flex h-full justify-center float-right">
                              <button onClick={recaptcha} className="relative border hover:border-sky-600 duration-500 group cursor-pointer text-sky-50  overflow-hidden h-10 w-full rounded-md bg-gray-300 p-2 flex justify-center items-center font-extrabold">
                                {/* <a className="z-10">Refresh</a> */}
                                <img className="w-5" src={refresh} alt="" srcset="" />
                              </button>
                            </div>
                          </div>

                          <div className="w-2/3 flex flex-col justify-center">
                            <input
                              type="number"
                              placeholder="Enter Captcha Here"
                              maxlength="6"
                              value={captchavalue}
                              onChange={(e) => setCaptchaValue(e.target.value)}
                              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
                            />
                          </div>
                        </div>
                        <div className="mb-6 ">
                          <button onClick={() => {
                            signup();
                          }} type='submit' className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded">
                            Submit <span className='reporttemplate_1951'>جمع کریں </span>
                          </button>
                        </div>
                        <hr className="mb-6 border-t" />

                        <div>
                          <p className="text-gray-500 leading-tight"> Click  <a className='font-bold text-black hover:underline' href={samplePDF1} target="_blank"
                            rel="noreferrer">
                            HERE
                          </a> to download the user manual on how to operate the portal.</p>
                          <p className="text-gray-500 leading-tight reporttemplate_1951 mt-2">دبایں <a className='font-bold text-black hover:underline' href={samplePDF1} target="_blank"
                            rel="noreferrer">
                            یہاں
                          </a>ہیاں دبہ کر پورٹل کے متعلق جانکاری حاصل کرے</p>
                        </div>

                      </div>
                    </div>

                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}








    </>
  );
};

export default DialogDefault;