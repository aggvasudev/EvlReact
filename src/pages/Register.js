
import React, { useState, useEffect } from "react";
import Footer from '../components/Footer'
import { Link } from "react-router-dom";
// import Logo from '../components/Logo'
import Blueheader from '../components/Blueheader';
import Logo from "../assets/logo.png";
import lady from "../assets/registration_image.jpg";
import { useNavigate } from "react-router-dom";


function Register() {

  const navigate = useNavigate();
  const [mobileNumber, setMobileNumber] = useState("");
  const [otpGenerated, setOtpGenerated] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [otp, setOtp] = useState("");
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [confmpassword, setConfmPassword] = useState("");
  const [email, setEmail] = useState("");
  const [captchavalue, setCaptchaValue] = useState("");

  const [captcha, setCaptcha] = useState("");
  const [firstValue, setFirstValue] = useState("");


  const [secondValue, setsecondValue] = useState("");

  const [labelvalue, setlabelvalue] = useState("");


  const [labecaptcha, setlabelcaptcha] = useState("");


  const [labelotp, setlabelotp] = useState("");




  const [lastName, setLastName] = useState("");

  const [labellastname, setlabellastname] = useState("");


  const [labelmobileNumber, setlabelmobileNumber] = useState("");
  const [labelemail, setlabelemail] = useState("");
  const [labelname, setlabelname] = useState("");

  const [labelpass, setlabelpass] = useState("");

  const [labelfile, setlabelfile] = useState("");



  const [labelcnfmpass, setlabelcnfmpass] = useState("");


  const [labelfiletype, setlabelfiletype] = useState("");


  const [isValidPassword, setIsValidPassword] = useState(true);

  const [filetype, setfiletype] = useState("");

  const [selectedFile, setSelectedFile] = useState(null);









  useEffect(() => {

    setlabelname();
    setlabellastname();

    setlabellastname();
    setlabelmobileNumber();
    setlabelcnfmpass();
    setlabelpass();

  }, []);




  const handlefiletype = (e) => {
    const value = e;
    setfiletype(value)

    if (filetype == null || filetype == '' || filetype == undefined) {

      setlabelfiletype("* choose file type first");
      // setlabelvalue("first name not be null")
    }
    else {
      setlabelfiletype("");


    }


  }


  const handleusernameChange = (e) => {
    const value = e.target.value;
    console.log(lastName);
    setlabelname();
    //setlabellastname();

    setlabellastname();
    setlabelmobileNumber();
    setlabelcnfmpass();
    setlabelpass();


    setUserName(value);


    const regex = /^[a-zA-Z\s]*$/;

    if (regex.test(value)) {
      setUserName(value);
      setlabelname('');
    } else {
      setlabelname('* Only characters are allowed.');
    }
  };



  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    sessionStorage.setItem("imgsession", file)


    if (filetype == null || filetype == '' || filetype == undefined) {

      setlabelfiletype("* choose file type first");

      return;


      // setlabelvalue("first name not be null")
    }

    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setlabelfile("File size exceeds 2MB. Please select a smaller file.");
        return; // Exit the function
      }
    }
    if (file !== null) {

      setlabelfile('');

      return;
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




  const handlemobileChange = (e) => {
    const value = e.target.value;
    console.log(lastName);
    setMobileNumber(value)
    if (username == null || username == '') {
      setlabelname("* first name not be null")
    }

  };

  const handlpassword = (e) => {
    const value = e.target.value;
    console.log(lastName);
    setPassword(value)

    const passwordRegex = /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&+=!])(?=\\S+$).{8,}$/;

    setIsValidPassword(passwordRegex.test(password));

    if (email == null || email == '') {
      setlabelemail('* email not be null')
    }
    else {
      setlabelemail('')

    }

  };

  const handlcnfmpassword = (e) => {
    const value = e.target.value;
    console.log(lastName);
    setConfmPassword(value)

    // const passwordRegex =/^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&+=!])(?=\\S+$).{8,}$/;


    if (password == null || password == '') {
      setlabelpass('* first password not be null')
    }
    else {
      setlabelpass('')

    }

    if (password !== value) {
      setlabelcnfmpass('* confirm password  not be matched')
    }
    else {
      setlabelcnfmpass('');
    }


  };


  const handleemailChange = (e) => {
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

    //   if(username==null || username=='')
    //   {
    // setlabelname("first name not be null")setlabelfiletype
    //   }
    //   if(lastName==null || lastName=='')
    //   {
    // setlabellastname("lastName name not be null")
    //   }
    //   if(mobileNumber==null || mobileNumber=='')
    //   {
    // setlabelmobileNumber("mobileNumber name not be null")
    //   }
    //   if(password==null ||password=='')
    //   {
    //     setlabelpass('first password not be null')
    //   }

    //   if(confmpassword==null ||confmpassword=='')
    //   {
    //     setlabelcnfmpass(' confmpassword not be null')
    //   }



  };


  const signup = async () => {




    if (confmpassword == null || confmpassword == '') {
      setlabelcnfmpass("* password not be null")
    }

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
      setlabelemail('')

    }


    if (otp == null || otp == '') {
      setlabelotp("* otp  not be null")
    }
    else {
      setlabelotp("")

    }





    if (captchavalue == null || captchavalue == '') {
      setlabelcaptcha("* captcha not be null")
    }
    else {
      setlabelcaptcha("")

    }




    if (password == null || password == '') {
      setlabelpass("* password not be null")
      return;
    }




    const fileInput = document.getElementById('file_input');


    const selectedFile = fileInput.files[0];



    if (selectedFile) {
      if (selectedFile.size > 2 * 1024 * 1024) {
        setlabelfile("File size exceeds 2MB. Please select a smaller file.");
        return; // Exit the function
      }
    }

    if (selectedFile === undefined) {

      setlabelfile('file is missing');


      if (filetype == null || filetype == '' || filetype == undefined) {

        setlabelfiletype("* choose file type ");




        // setlabelvalue("first name not be null")
      }

      return;
    }

    if (filetype == null || filetype == '' || filetype == undefined) {

      setlabelfiletype("* choose file type ");

      return;


      // setlabelvalue("first name not be null")
    }

    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Cookie", "JSESSIONID=09EFDFCA0F4B13234EC4DE1BD60ACB2C");

    const formData = new FormData();

    const raw = JSON.stringify({
      "firstName": username,
      "lastName": lastName,
      "confm_password": confmpassword,
      "mobileNumber": mobileNumber,
      "password": password,
      "firstValue": firstValue,
      "secondValue": secondValue,
      "otp": otp,
      "emailId": email,
      "captchaValue": captchavalue,
      "idProof": filetype,
      "file": "string"

    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/jp/ec/signUp", requestOptions);



    if (!response.ok) {


      throw new Error(`HTTP error! Status: ${response.status}`);
    }


    const result = await response.json();
    console.log(result);
    alert(result.message)
    if (!response.ok) {

      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    if (result.status === 200) {
      console.log("okkggfgf")

      //console.log(captcha)
      // Set success message to be displayed in HTML
      setSuccessMessage(result.msg);
      sessionStorage.setItem("userid", result.id)
      fileupload();


      navigate("/login");

      // 
    } else {
      console.error("Error in OTP generation:", result.msg);
      //alert(result.msg)
      setSuccessMessage(result.msg);
      // Handle error
    }


  };



  const fileupload = async () => {
    const formData = new FormData();
    const fileInput = document.getElementById('file_input');
    const selectedFile = fileInput.files[0];




    formData.append('file', selectedFile);

    formData.append('userid', sessionStorage.getItem("userid"));

    try {
      const response = await fetch('https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/jp/ec/uploadfile', {
        method: 'POST',
        body: formData,
      });
      const data = await response.text();
      console.log(data);
    } catch (error) {
      console.error('Error uploading file:', error);
    }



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

      const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/captcha/generate", requestOptions);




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

    const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/captcha/generate", requestOptions);




    const result = await response.json();
    console.log(result);



    setFirstValue(result.firstValue);
    setsecondValue(result.secondValue);


    console.log(captcha)
    // Set success message to be displayed in HTML
    setSuccessMessage(result.msg);




  };



  const verifyOtp = async () => {
    try {
      const myHeaders = new Headers();
      myHeaders.append("Cookie", "JSESSIONID=09EFDFCA0F4B13234EC4DE1BD60ACB2C");

      const formdata = new FormData();
      formdata.append("mobileNUmber", mobileNumber);
      formdata.append("Otp", otp);

      const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: formdata,
        redirect: "follow"
      };

      const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/jp/ec/verifyotp", requestOptions);



      if (!response.ok) {


        throw new Error(`HTTP error! Status: ${response.status}`);
      }


      const result = await response.json();
      console.log(result);
      if (!response.ok) {

        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      if (result.status === 200) {
        console.log("okkggfgf")

        console.log(captcha)
        // Set success message to be displayed in HTML
        setSuccessMessage(result.msg);


        // Update the state or perform other actions
        setOtpGenerated(true);
      } else {
        console.error("Error in OTP generation:", result.msg);
        setSuccessMessage(result.msg);
        // Handle error
      }


    } catch (error) {
      console.error("Fetch error:", error);
    }
  };




  const generateOtp = async () => {
    try {
      const formdata = new FormData();
      formdata.append("mobile", mobileNumber);

      const requestOptions = {
        method: "POST",
        body: formdata,
        redirect: "follow",
      };

      const response = await fetch(
        "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/jp/ec/generateOtp",
        requestOptions
      );

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();
      console.log("okk")
      console.log(result)

      if (result.status === 0) {
        console.log("okkggfgf")
        console.log("OTP generated successfull", result.otp);



        // Set success message to be displayed in HTML
        setSuccessMessage(result.msg);


        // Update the state or perform other actions
        setOtpGenerated(true);
      } else if (result.status === 401) {
        console.error("Error in OTP generation:", result.msg);

        alert(result.msg)
        // Handle error
      }
    } catch (error) {
      console.error("Fetch error:", error);
      // Handle error
    }
  };


  return (
    <div className="min-h-screen">
      <div className="h-screen">
        {/* assecibility header  */}
        <Blueheader />
        <div className="lg:flex sm:flex-col md:flex-row w-full min-h-[100vh] drop-shadow-2xl">
          <div className="lg:w-1/2 sm:w-full bg-white rounded-lg md:rounded-none py-10">

            {/* Chief electoral logo  */}
            <div className="flex justify-center md:my-8 ">
              <div>
                <img className="w-20" src={Logo} alt="" srcset="" />
              </div>
              <div className="ms-3 leading-tight">
                <p className="text-left font-medium">मुख्य निर्वाचन अधिकारी, जम्मू एवं कश्मीर</p>
                <p className="text-left font-bold">Chief Electoral Officer, Jammu & Kashmir</p>
                <p className="text-left font-medium reporttemplate_1951 leading-loose">چیف الیکٹورل آفیسر، جموں و کشمیر</p>
              </div>
            </div>

            {/* registration form start  */}
            <h3 className="text-center font-bold text-2xl pt-3 pb-2">
              Registration Form for the Extraction of Voter List
            </h3>
            <p className="text-center font-light text-sm">
              Enter your details to continue
            </p>

            <div className="sm:grid-cols-2 w-full grid gap-x-3 pb-4 lg:px-16 max-w-3xl mx-auto">
              <div className="w-full max-w-md mx-auto mb-2">
                <div className="flex flex-col justify-center">
                  {/* <p className='text-left'>First Name</p> */}
                  <input
                    type="text"
                    placeholder="First name"
                    value={username}
                    onChange={handleusernameChange}
                    className="px-2 w-full border rounded py-2 text-gray-700 focus:outline-blue-900 border-orange-200"

                  />
                </div>
                <div className="text-left">
                  <label className="text-red-600 text-sm">{labelname}</label>
                </div>
              </div>
              <div className="w-full max-w-md mx-auto mb-2">
                <div className="flex flex-col justify-center">
                  {/* <p labelnameclassName='labelnametext-left'>Last Name</p> */}
                  <input
                    type="text"
                    placeholder="lastName"
                    value={lastName}
                    onChange={handlelastnameChange}
                    //  onChange={(e) => setLastName(e.target.value)}
                    className="px-2 w-full border rounded py-2 text-gray-700 focus:outline-blue-900 border-orange-200"
                  />
                </div>
                <div className="text-left">
                  <label className="text-red-600 text-sm">{labellastname}</label>
                </div>


              </div>
              <div className="w-full max-w-md mx-auto mb-2">
                <div className="flex flex-col justify-center">
                  <input
                    maxLength="10"
                    type="number"
                    placeholder="Mobile number"
                    // value={mobileNumber}
                    onChange={handlemobileChange}
                    className="px-2 w-full border rounded py-2 text-gray-700 focus:outline-blue-900 border-orange-200"
                  />
                </div>
                <div className="text-left">
                  <label className="text-red-600 text-sm">{labelmobileNumber}</label>
                </div>


              </div>
              <div className="w-full max-w-md mx-auto mb-2">
                <div className="flex flex-col justify-center">
                  {/* <p className='text-left'>Email Address</p> */}
                  <input
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={handleemailChange}
                    className="px-2 w-full border rounded py-2 text-gray-700 focus:outline-blue-900 border-orange-200"
                  />
                </div>
                <div className="text-left">
                  <label className="text-red-600 text-sm">{labelemail}</label>

                </div>

              </div>
              <div className="w-full max-w-md mx-auto mb-2">
                <div className="flex flex-col justify-center">
                  {/* <p className='text-left'>Select ID Proof</p> */}

                  <select id="filetype" value={filetype}

                    onChange={(event) => handlefiletype(event.target.value)}

                    className="px-2 w-full border rounded py-2 text-gray-700 focus:outline-blue-900 border-orange-200"
                  >
                    <option selected>Choose ID Type</option>
                    <option value="Aadhar•••••••• Card">Aadhar Card</option>
                    <option value="Passport">Passport</option>
                    <option value="Driving Licence">Driving Licence</option>
                  </select>
                </div>
                <div className="text-left">
                  <label className="text-red-600 text-sm">{labelfiletype}</label>

                </div>
              </div>
              <div className="w-full max-w-md mx-auto mb-2">
                <div className="flex flex-col justify-center">
                  {/* <p className='text-left'>Upload file</p> */}
                  <input
                    className="px-2 w-full border rounded text-gray-700 focus:outline-blue-900 border-orange-200"
                    aria-describedby="file_input_help"
                    id="file_input"
                    type="file"
                    onChange={handleFileChange}
                  />
                </div>
                <div className="text-left">

                  <label className="text-red-600 text-sm">{labelfile}</label>
                </div>
              </div>

              <div className="w-full max-w-md mx-auto mb-2">
                <div className="flex flex-col justify-center">
                  {/* <p className='text-left'>Password</p> */}
                  <input
                    type="password"
                    value={password}

                    onChange={handlpassword}
                    placeholder="Enter password here"
                    className="px-2 w-full border rounded py-2 text-gray-700 focus:outline-blue-900 border-orange-200"
                  />
                </div>
                <div className="text-left">

                  <label className="text-red-600 text-sm">{labelpass}</label>
                </div>

              </div>
              <div className="w-full max-w-md mx-auto mb-2">
                <div className="flex flex-col justify-center">
                  {/* <p className='text-left'>Confirm Password</p> */}
                  <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confmpassword}
                    onChange={handlcnfmpassword}

                    className="px-2 w-full border rounded py-2 text-gray-700 focus:outline-blue-900 border-orange-200"
                  />
                </div>
                <div className="text-left">

                  <label className="text-red-600 text-sm">{labelcnfmpass}</label>
                </div>

              </div>

              <div className="w-full max-w-md mx-auto mb-2">
                <div className="flex flex-col justify-center">
                  {/* <p className='text-left'>OTP</p> */}
                  <input
                    type="number"
                    placeholder="Enter the otp"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}

                    maxlength="6"
                    className="appearance-none px-2 w-full border rounded py-2 text-gray-700 focus:outline-blue-900 border-orange-200"
                  />
                </div>
                <div className="text-left">

                  <label className="text-red-600 text-sm">{labelotp}</label>
                </div>
              </div>
              <div className="w-full mx-auto mb-2">
                <div className="flex h-full justify-center">
                  <button
                    onClick={generateOtp}
                    className="relative border hover:border-sky-600 duration-500 group cursor-pointer text-sky-50 overflow-hidden h-10 w-full rounded-md bg-green-600 p-2 flex justify-center items-center font-semibold"
                  >
                    <a className="z-10">Generate OTP</a>
                  </button>

                  <button
                    onClick={verifyOtp}

                    className="relative border hover:border-sky-600 duration-500 group cursor-pointer text-sky-50 overflow-hidden h-10 w-full rounded-md bg-blue-600 p-2 flex justify-center items-center font-semibold"
                  >
                    <a className="z-10">Verify OTP</a>
                  </button>

                  {successMessage && (
                    <div className="text-green-600 font-bold mt-4">
                      {successMessage}
                    </div>
                  )}
                </div>
              </div>


              <div className="w-full flex mx-auto mb-2 border-orange-200 border rounded-md text-centers justify-between items-center">
                <p className="mx-auto text-justify text-xl text-orange-700 font-bold">{firstValue || "N/A"}</p>
                <p className="mx-auto text-justify text-xl text-orange-700 font-bold">+</p>
                <p className="mx-auto text-justify text-xl text-orange-700 font-bold">{secondValue || "N/A"}</p>
                <p className="mx-auto text-justify text-xl text-orange-700 font-bold">=</p>
                <p className="mx-auto text-justify text-xl text-orange-700 font-bold">?</p>
                <div className="flex h-full justify-center">
                  <button onClick={recaptcha} className="relative border hover:border-sky-600 duration-500 group cursor-pointer text-sky-50 overflow-hidden h-10 rounded-md bg-green-600 p-2 flex justify-center items-center font-semibold">
                    <a className="z-10">Refresh</a>
                  </button>
                </div>
              </div>
              <div className="w-full max-w-md mx-auto mb-2">
                <div className="flex flex-col justify-center">
                  {/* <p className='text-left'>OTP</p> */}
                  <input
                    type="number"
                    placeholder="Enter Captcha Here"
                    maxlength="6"
                    value={captchavalue}
                    onChange={(e) => setCaptchaValue(e.target.value)}
                    className="appearance-none px-2 w-full border rounded py-2 text-gray-700 focus:outline-blue-900 border-orange-200"
                  />

                  <div className="text-right">

                    <label className="text-red-600 text-sm">{labecaptcha}</label>
                  </div>

                </div>
              </div>
            </div>
            <div className="lg:px-16 max-w-3xl w-full mx-auto">
              <button
                onClick={() => {
                  signup();
                }}
                className="relative border hover:border-sky-600 duration-500 group cursor-pointer text-sky-50  overflow-hidden h-10 w-full rounded-md bg-orange-600 p-2 flex justify-center items-center font-bold ">
                Sign up
              </button>

            </div>
            {/* or divider  */}
            <div className="flex lg:px-16 md:my-4">
              <hr className="w-full m-auto border-t-2 border-gray-300" />
              <p className="mx-12">or</p>
              <hr className="w-full m-auto border-t-2 border-gray-300" />
            </div>
            <div className="w-full max-w-md mb-2 mx-auto justify-center flex flex-col lg:flex-row px-3 mt-4">
              <p className="flex items-center pl-5">
                Already have an account?
                <Link className="text-red-600 font-semibold px-1" to="/login">
                  Sign in
                </Link>
              </p>
            </div>
          </div>

          <div className="lg:w-1/2 sm:w-full bg-[#EEEFF1] hidden rounded-lg md:rounded-none lg:flex justify-center">
            <img src={lady} alt="" srcset="" />
          </div>
        </div>
        <footer className="py-1 w-full bg-dark-blue blue md:fixed none bottom-0">
          <p className="text-center h-full items-center justify-center text-white flex">
            Copyright 2024. All rights reserved.
          </p>
        </footer>
        {/* <Footer /> */}
      </div>
    </div>
  );
}

export default Register;
