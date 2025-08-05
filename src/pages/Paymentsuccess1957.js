import React,{useState,useEffect} from "react";
// import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import {  useNavigate } from "react-router-dom";
// import Logo from '../components/Logo'
function Paymentsuccess1957() {
  const navigate = useNavigate();

  navigate("/evl/dashboard");


  const urlParams = new URLSearchParams(window.location.search);
  const stauspayment = urlParams.get('paymentstatus');

  
  const famiyid=sessionStorage.getItem("familyId");
  if(!famiyid)
  {
		window.location.href = "https://ceoelection-oldelectoralroll.jk.gov.in/evl/dashboard";

  }

  window.onpopstate = function (event) {
		window.location.href = "https://ceoelection-oldelectoralroll.jk.gov.in/evl/dashboard";
	};
  const currentUser=sessionStorage.getItem("mobileNumber");
  console.log("currentUser",currentUser);
  const tehsil=sessionStorage.getItem("tehsilvalue");
  const patwari=sessionStorage.getItem("patwarivalue");
  const mohalla=sessionStorage.getItem("mohallalvalue");
  const purposeDocs=sessionStorage.getItem("purposedocs");
  const userIds=sessionStorage.getItem("id") 

  const familyid1957=sessionStorage.getItem("family1957");

  


 const combin = async () => {
  

    console.log("heydfggfggf");
    const myHeaders = new Headers();
    myHeaders.append("Authorization",   "Bearer "+sessionStorage.getItem("token"));
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
    
			const formdata = new FormData();
            formdata.append("familyId", famiyid);
			formdata.append("userId", userIds);
			formdata.append("tehsil", tehsil);
			formdata.append("patwari", patwari);
			formdata.append("year", sessionStorage.getItem("year"));
			formdata.append("district", tehsil);
      formdata.append("purposeDocs", purposeDocs);



		  try {
			const requestOptions = {
			  method: "POST",
			  body: formdata,
        headers: myHeaders,

			  redirect: "follow"
			};
			const response = await fetch(
			  "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/voterDetailsSave",
			  requestOptions
			);
			const result = await response.json();

      localStorage.setItem("mobileNumber",currentUser)



      navigate(`/evl/ReportTemplate_1951_combine?familyId=${familyid1957}&currentUser=${currentUser}`);
       sessionStorage.setItem("mobileNumber", currentUser)
			//setData(result);
		  } catch (error) {
			console.error(error);
		  }
		};


  



 

 

  return (
    <div className='flex h-screen bg-blue-200'>
      <div className="m-auto flex flex-col items-center bg-white w-96 h-auto pt-5 pb-7 border border-gray-200 rounded-lg space-y-8"
      >

{stauspayment === 'Transaction Successful' && (
  <div className='relative -mt-20'>
    <svg
      fill="currentColor"
      viewBox="0 0 20 20"
      className="w-52 h-52 text-green-400"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        clipRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
        fillRule="evenodd"
      ></path>
    </svg>
  </div>
)}

{stauspayment !== 'Transaction Successful' && (
  <div className='relative -mt-20'>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="144px" height="144px">
      <path fill="#f44336" d="M44,24c0,11.045-8.955,20-20,20S4,35.045,4,24S12.955,4,24,4S44,12.955,44,24z"/>
      <path fill="#fff" d="M29.656,15.516l2.828,2.828l-14.14,14.14l-2.828-2.828L29.656,15.516z"/>
      <path fill="#fff" d="M32.484,29.656l-2.828,2.828l-14.14-14.14l2.828-2.828L32.484,29.656z"/>
    </svg>
  </div>
)}
        <section className="flex flex-col text-center space-y-1">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            {stauspayment}
          </h2>
        </section>

        {stauspayment === 'Transaction Successful' && (
          <section className="flex w-full flex-col space-y-2 px-9">
            <button
              onClick={() => combin()}
              className="py-3 font-medium tracking-wide capitalize transition-colors duration-300 transform bg-gray-100 rounded-md hover:bg-gray-200 text-lg text-gray-600"
            >
              Download Now
            </button>
          </section>
        )}
      </div>


    </div>
  )
}

export default Paymentsuccess1957