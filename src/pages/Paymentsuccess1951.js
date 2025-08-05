import React,{useState,useEffect} from "react";
// import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import {  useNavigate } from "react-router-dom";
// import Logo from '../components/Logo'
function Paymentsuccess1951() {
  const navigate = useNavigate();

   
  const tehsil = sessionStorage.getItem("tehsilvalue");
  const patwari = sessionStorage.getItem("patwarivalue");
  const mohalla = sessionStorage.getItem("mohallalvalue");
  const purposeDocs = sessionStorage.getItem("purposedocs");
  const userIds = sessionStorage.getItem("id");

  const tehsil1957=sessionStorage.getItem("tehsil1957");
  const patwari1957=sessionStorage.getItem("patwari1957");
  const mohalla1957=sessionStorage.getItem("mohalla1957");
 const consistency1957=sessionStorage.getItem("consistency1957");

 const district1957=sessionStorage.getItem("district1957");

 const purposeDocs1957=sessionStorage.getItem("purposedocs");

  const userIds11957=sessionStorage.getItem("id") 

  const tehsil1971=sessionStorage.getItem("tehsil1971");
  const patwari1971=sessionStorage.getItem("patwari1971");
  const mohalla1971=sessionStorage.getItem("mohalla1971");
 const consistency1971=sessionStorage.getItem("consistency1971");

 const district1971=sessionStorage.getItem("district1971");

 const purposeDocs1971=sessionStorage.getItem("purposedocs");

  const userIds11971=sessionStorage.getItem("id") 


  const tehsil2008=sessionStorage.getItem("tehsil2008");
  const patwari2008=sessionStorage.getItem("patwari2008");
  const mohalla2008=sessionStorage.getItem("mohalla2008");
 const consistency2008=sessionStorage.getItem("consistency2008");

 const district2008=sessionStorage.getItem("district2008");

 const purposeDocs2008=sessionStorage.getItem("purposedocs");

  const userIds2008=sessionStorage.getItem("id") 
  const [userData, setUserData] = useState({
   
    tehsil: null,
    patwari: null,
    mohalla: null,
    purposeDocs: null,
    userIds: null,

    tehsil1957: null,
    patwari1957: null,
    mohalla1957: null,
    consistency1957: null,
    district1957: null,
    purposeDocs1957: null,
    userIds11957: null,


    
    tehsil1971: null,
    patwari1971: null,
    mohalla1971: null,
    consistency1971: null,
    district1971: null,
    purposeDocs1971: null,
    userIds11971: null,

     
    tehsil2008: null,
    patwari2008: null,
    mohalla2008: null,
    consistency2008: null,
    district2008: null,
    purposeDocs2008: null,
    userIds2008: null,
  });

 // navigate("/evl/dashboard");


  const urlParams = new URLSearchParams(window.location.search);
  const stauspayment = urlParams.get('paymentstatus');

  
  const famiyid=sessionStorage.getItem("familyId");
  const familyid1957=sessionStorage.getItem("familyId1957");

  const familyId1971=sessionStorage.getItem("familyId1971");


  const famiyid2008=sessionStorage.getItem("familyId2008");





  if (!familyid1957 && !famiyid &&!familyId1971 &&!famiyid2008) {
    
      window.location.href = "https://ceoelection-oldelectoralroll.jk.gov.in/evl/dashboard";
  
    }
    window.onpopstate = function (event) {
      window.location.href = "https://ceoelection-oldelectoralroll.jk.gov.in/evl/dashboard";
    };
  
  // const currentUser=sessionStorage.getItem("mobileNumber");
  // console.log("currentUser",currentUser);
  // const tehsil=sessionStorage.getItem("tehsilvalue");
  // const patwari=sessionStorage.getItem("patwarivalue");
  // const mohalla=sessionStorage.getItem("mohallalvalue");
  // const purposeDocs=sessionStorage.getItem("purposedocs");
  // const userIds=sessionStorage.getItem("id") 
  const currentUser = sessionStorage.getItem("mobileNumber");
  useEffect(() => {


    let  familyIdNumber='';

    let  puposeDoc='';

    if(famiyid)
    {
      familyIdNumber=famiyid;
      puposeDoc=purposeDocs;
    }
    else if(familyid1957)
    {
      familyIdNumber=familyid1957;
      puposeDoc=purposeDocs1957;

    }
    else if(familyId1971)
    {
      familyIdNumber=familyId1971;
      puposeDoc=purposeDocs1971;


    }
    else if(famiyid2008)
    {
      familyIdNumber=famiyid2008;
      puposeDoc=purposeDocs2008;

    }
 
    if(stauspayment ==='Transaction Successful')
    {
      if (familyIdNumber) {
        const formdata = new FormData();
        formdata.append("familyId", familyIdNumber);
        formdata.append("purposeSave", puposeDoc);
        formdata.append("userId", userIds);

        const requestOptions = {
          method: "POST",
          body: formdata,
          redirect: "follow"
        };

        fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/purposeSave", requestOptions)
          .then((response) => response.text())
          .then((result) => console.log("Server response:", result))
          .catch((error) => console.error("Error sending purposeSave:", error));
      } else {
        console.warn("familyId1951 not found in sessionStorage");
      }
    } else {
      console.log("Payment not successful or not marked as 'Transaction Successful'");
    
    }




   

    setUserData({
     
      tehsil,
      patwari,
      mohalla,
      purposeDocs,
      userIds,
      tehsil1957,
      patwari1957,
      mohalla1957,
      consistency1957,
      district1957,
      purposeDocs1957,
      userIds11957,


      tehsil1971,
      patwari1971,
      mohalla1971,
      consistency1971,
      district1971,
      purposeDocs1971,
      userIds11971,


      tehsil2008,
      patwari2008,
      mohalla2008,
      consistency2008,
      district2008,
      purposeDocs2008,
      userIds2008

    });
  }, []);



 const combin = async () => {
  
  
  if(famiyid)
  {

    console.log("heydfggfggf");
    const myHeaders = new Headers();
    myHeaders.append("Authorization",   "Bearer "+sessionStorage.getItem("token"));
    myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
    
			const formdata = new FormData();
            formdata.append("familyId", famiyid);
			formdata.append("userId", userData.userIds);
			formdata.append("tehsil", userData.tehsil);
			formdata.append("patwari", userData.patwari);
			formdata.append("year", sessionStorage.getItem("year"));
			formdata.append("district",userData.tehsil);
      formdata.append("purposeDocs", userData.purposeDocs);



		  try {
			// const requestOptions = {
			//   method: "POST",
			//   body: formdata,
      //   headers: myHeaders,

			//   redirect: "follow"
			// };
			// const response = await fetch(
			//   "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/voterDetailsSave",
			//   requestOptions
			// );
			// const result = await response.json();

      localStorage.setItem("mobileNumber",currentUser)



      navigate(`/evl/ReportTemplate_1951_combine?familyId=${famiyid}&currentUser=${currentUser}`);
       sessionStorage.setItem("mobileNumber", currentUser)
			//setData(result);
		  } catch (error) {
			console.error(error);
		  }
    }
    else if(familyid1957){


      console.log("heydfggfggf");
      const myHeaders = new Headers();
      myHeaders.append("Authorization",   "Bearer "+sessionStorage.getItem("token"));
      myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
      
        const formdata = new FormData();
              formdata.append("familyId", familyid1957);
        formdata.append("userId", userData.userIds11957);
        formdata.append("tehsil", userData.tehsil1957);
        formdata.append("patwari", userData.patwari1957);
        formdata.append("year", sessionStorage.getItem("year"));
        formdata.append("consistency", userData.consistency1957);
        formdata.append("district", userData.district1957);
        formdata.append("mohalla", userData.mohalla1957);
        formdata.append("purposeDocs", userData.purposeDocs);

  
  
        try {
        // const requestOptions = {
        //   method: "POST",
        //   body: formdata,
        //   headers: myHeaders,
  
        //   redirect: "follow"
        // };
        // const response = await fetch(
        //   "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/1957/voterDetailsSave1957",
        //   requestOptions
        // );
        // const result = await response.json();
  
        localStorage.setItem("mobileNumber",currentUser)
  
  
  
        navigate(`/evl/ReportTemplate_1957_urdu?familyId=${familyid1957}&currentUser=${currentUser}`);
         sessionStorage.setItem("mobileNumber", currentUser)
        //setData(result);
        } catch (error) {
        console.error(error);
        }

    }
    else if(familyId1971)
    {
      
      console.log("heydfggfggf");
      const myHeaders = new Headers();
      myHeaders.append("Authorization",   "Bearer "+sessionStorage.getItem("token"));
      myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
      
        const formdata = new FormData();
              formdata.append("familyId", familyId1971);
        formdata.append("userId", userData.userIds11971);
        formdata.append("tehsil", userData.tehsil1971);
        formdata.append("patwari", userData.patwari1971);
        formdata.append("year", sessionStorage.getItem("year"));
        formdata.append("consistency", userData.consistency1971);
        formdata.append("district", userData.district1971);
        formdata.append("mohalla", userData.mohalla1971);
        formdata.append("purposeDocs", userData.purposeDocs);

  
  
        try {
        // const requestOptions = {
        //   method: "POST",
        //   body: formdata,
        //   headers: myHeaders,
  
        //   redirect: "follow"
        // };
        // const response = await fetch(
        //   "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/1971/voterDetailsSave1971",
        //   requestOptions
        // );
        // const result = await response.json();
  
        localStorage.setItem("mobileNumber",currentUser)
  
  
  
        navigate(`/evl/ReportTemplate_1971_urdu?familyId=${familyId1971}&currentUser=${currentUser}`);
         sessionStorage.setItem("mobileNumber", currentUser)
        //setData(result);
        } catch (error) {
        console.error(error);
        }

    }

///20008
else if(famiyid2008)
{
  
  console.log("heydfggfggf");
  const myHeaders = new Headers();
  myHeaders.append("Authorization",   "Bearer "+sessionStorage.getItem("token"));
  myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
  
    const formdata = new FormData();
          formdata.append("familyId", famiyid2008);
    formdata.append("userId", userData.userIds2008);
    formdata.append("tehsil", userData.tehsil2008);
    formdata.append("patwari", userData.patwari2008);
    formdata.append("year", sessionStorage.getItem("year"));
    formdata.append("consistency", userData.consistency2008);
    formdata.append("district", userData.district2008);
    formdata.append("mohalla", userData.mohalla2008);
    formdata.append("purposeDocs", userData.purposeDocs2008);



    try {
    // const requestOptions = {
    //   method: "POST",
    //   body: formdata,
    //   headers: myHeaders,

    //   redirect: "follow"
    // };
    // const response = await fetch(
    //   "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/2008/voterDetailsSave2008",
    //   requestOptions
    // );
    // const result = await response.json();

    localStorage.setItem("mobileNumber",currentUser)



    navigate(`/evl/ReportTemplate_2008?familyId=${famiyid2008}&currentUser=${currentUser}`);
     sessionStorage.setItem("mobileNumber", currentUser)
    //setData(result);
    } catch (error) {
    console.error(error);
    }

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

export default Paymentsuccess1951