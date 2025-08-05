import React, { useState, useEffect } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import Logo from '../components/Logo';
import Barcode from '../assets/barcode.png';
import Sample_list from '../assets/sample list - Copy.jpg';
import Emblem_of_India from '../assets/Emblem_of_India.png';

import CryptoJS from 'crypto-js';
import PrintComponent from '../components/PrintComponent';




// import ReportTemplate_1951 from './ReportTemplate_1951'

const ReportTemplate_1951_urdu_english = () => {

	const navigate = useNavigate();


	const [data, setData] = useState([]);


	const [mobilenumber, setmobilenumber] = useState("");


	const [fullname, setfullname] = useState("");


	const [tehsil1, setTehsil1] = useState("");

	const [patwar, setpatwar] = useState("");


	const [mouzat, setmouzat] = useState("");


	const [tehsileng, setTehsileng] = useState("");

	const [patwar_eng, setpatwar_eng] = useState("");


	const [mouzat_eng, setmouzat_eng] = useState("");


	const [fetchFamilyImg, setfetchFamilyImg] = useState("");

	const [fetchFamilyImglist, setfetchFamilyImglist] = useState([]);

	const [qrfetch, setqrfetch] = useState("");


	const [familyID, setfamilyID] = useState("");



	
	const [docDate, setDocDate] = useState("");

	
	const [userID, setUserID] = useState("");

	
	
	const [purposeDocuments, setpurposeDocuments] = useState("");

	const [transactionId, settransactionId] = useState("");





	const tehsil = sessionStorage.getItem("tehsilvalue");
	const patwari = sessionStorage.getItem("patwarivalue");
	const mohala = sessionStorage.getItem("mohallalvalue");

	const year = sessionStorage.getItem("year")

	const purposeDocs = sessionStorage.getItem("purposedocs")

	const [base64Image, setBase64Image] = useState('');


	console.log(tehsil);
	console.log(patwari);
	console.log(mohala);


	const qrcodes = sessionStorage.getItem("qrcodeimg")

	console.log("qrshow===>", qrcodes);
	// useEffect(() => {
	// 	// Assuming you receive the base64Image from your backend
	// 	//const qrImageBase64 = 'your_base64_string_here';
	// 	setBase64Image(qrImageBase64);
	//   }, []);


	//console.log('qr===',qr)

	// 	 useEffect(() => {
	//     // The data that the QR code will contain

	//     // Generate QR code
	//     QRCode.toDataURL(qrcodes)
	//   .then((base64Image) => {
	//     console.log('Base64 Image:', base64Image); // Log the base64 encoded image URL
	//     // Now you can use 'base64Image' to display or manipulate the QR code image
	//   })
	//   .catch((error) => {
	//     console.error('Error generating QR code:', error);
	//   });
	//   }, []);

	//   console.log(base64Image);

	var id;
	var mobileNumber;
	var email;
	var full_name;


	id = sessionStorage.getItem("id");
	full_name = sessionStorage.getItem("firstName")
	email = sessionStorage.getItem("emailId");
	mobileNumber = sessionStorage.getItem("mobileNumber")

	const currentDate = new Date().toLocaleDateString();
	const [currentDateurdu, setcurrentDateurdu] = useState("");


	const familyId = sessionStorage.getItem("valuevoter");



	useEffect(() => {
		const urduNumerals = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];


		let urduValue = '';
		for (let i = 0; i < docDate.length; i++) {
			let digit = parseInt(docDate[i]);
			if (!isNaN(digit)) {
				urduValue += urduNumerals[digit];
			} else {
				urduValue += docDate[i];
			}
		}

		setcurrentDateurdu(urduValue);

	}, []);

	function printDocument() {



		window.print();


	}





	const urlParams = new URLSearchParams(window.location.search);
	const familyIdsenc = urlParams.get('familyId');

	const Dispatchnumber = familyIdsenc.split('FAM-');

	const [Dispatchnumberurdu, setDispatchnumberurdu] = useState("");


	useEffect(() => {
		const urduNumerals = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];


		let urduValue = '';
		for (let i = 0; i < Dispatchnumber.length; i++) {
			let digit = parseInt(Dispatchnumber[i]);
			if (!isNaN(digit)) {
				urduValue += urduNumerals[digit];
			} else {
				urduValue += Dispatchnumber[i];
			}
		}

		setDispatchnumberurdu(urduValue);

	}, []);


	const mobilu = urlParams.get('currentUser');


	const bytes = CryptoJS.AES.decrypt(familyIdsenc, mobilu);
	// const familyIds = bytes.toString(CryptoJS.enc.Utf8);

	// const tehsilurl = urlParams.get('tehsil');
	// const patwariurl = urlParams.get('patwari');
	// const mohallalurl = urlParams.get('mohallal');




	// console.log("ddd", familyIds);




	useEffect(() => {
		const fetchData = async () => {


			const formdata = new FormData();

			formdata.append("mobileNumber", mobilu);

			try {
				const requestOptions = {
					method: "POST",
					body: formdata,
					redirect: "follow"
				};
				const response = await fetch(
					"https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/currentUser",
					requestOptions
				);
				const result = await response.json();
				const currentusername = result.firstName;
				if (currentusername == null || currentusername == '') {
					navigate("/404_error.js")
				}

				setfullname(currentusername);

				const currentmobile = result.mobileNumber;
				setmobilenumber(currentmobile);

				const currentemail = result.emailId;
				setUserID(result.id);
				const user = result.id
				//(result.id)
				console.log("userIdres", user);

				sessionStorage.setItem("userIds", user);



				//	setData(result);
			} catch (error) {
				console.error(error);
			}
		};

		fetchData();
	}, []);



	useEffect(() => {
		const fetchData = async () => {
			const formdata = new FormData();
			formdata.append("mobile", mobilu);
			formdata.append("familyId", familyIdsenc);

			try {
				const requestOptions = {
					method: "POST",
					body: formdata,
					redirect: "follow"
				};
				const response = await fetch(
					"https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/voterlDetails",
					requestOptions
				);
				const result = await response.json();
                setDocDate(result.createDate);
				setpurposeDocuments(result.purposeDocs);
				settransactionId(result.transactionId);
				//	setData(result);
			} catch (error) {
				console.error(error);
			}
		};

		fetchData();
	}, []);




	useEffect(() => {
		const fetchData = async () => {


			const formdata = new FormData();
			formdata.append("familyId", familyIdsenc);
			try {
				const requestOptions = {
					method: "POST",
					body: formdata,
					redirect: "follow"
				};
				const response = await fetch(
					"https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/qrShow",
					requestOptions
				);
				const result = await response.json();


				setqrfetch(result.data)

			} catch (error) {
				console.error(error);
			}
		};

		fetchData();
	}, []);



	useEffect(() => {
		const fetchData = async () => {


			const formdata = new FormData();
			formdata.append("familyId", familyIdsenc);
			try {
				const requestOptions = {
					method: "POST",
					body: formdata,
					redirect: "follow"
				};
				const response = await fetch(
					"https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/fetchFamilyImg",
					requestOptions
				);
				const result = await response.json();


				setfetchFamilyImglist(result)

			} catch (error) {
				console.error(error);
			}
		};

		fetchData();
	}, []);












	useEffect(() => {
		const fetchData = async () => {


			const formdata = new FormData();
			formdata.append("familyId", familyIdsenc);
			try {
				const requestOptions = {
					method: "POST",
					body: formdata,
					redirect: "follow"
				};
				const response = await fetch(
					"https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/getdataUrduEng",
					requestOptions
				);
				const result = await response.json();
				// if (Array.isArray(result) && result.length > 0) {
				// 	setData(result);
				// } else {
				// 	// Handle the case when the result is an empty array
				// 	console.log("Received an empty array from the server");
				// 	navigate("/404_error.js")

				// }

				setData(result);
				const firstObject = result[0];
				const urduDatas = firstObject.urdudata;

				const engDatas = firstObject.englishdata;

				setTehsileng(engDatas.tehsil_eng)
				setmouzat_eng(engDatas.mohalla_english)
				setpatwar_eng(engDatas.patwar_eng)

				setTehsil1(urduDatas.tehsil);
				setpatwar(urduDatas.patwar)
				setmouzat(urduDatas.mohalla_urdu)
				console.log(tehsil1);
			} catch (error) {
				console.error(error);
			}
		};

		fetchData();
	}, []);

	window.onpopstate = function (event) {
		window.location.href = "https://ceoelection-oldelectoralroll.jk.gov.in/evl/dashboard";
	};

	//   useEffect(() => {
	// 	const fetchData = async () => {


	// 		const formdata = new FormData();
	//         formdata.append("familyId", familyIds);
	// 		formdata.append("userId", sessionStorage.getItem("userIds"));
	// 		formdata.append("tehsil", tehsil);
	// 		formdata.append("patwari", patwari);
	// 		formdata.append("year", year);
	// 		formdata.append("district", tehsil);

	// 	  try {
	// 		const requestOptions = {
	// 		  method: "POST",
	// 		  body: formdata,
	// 		  redirect: "follow"
	// 		};
	// 		const response = await fetch(
	// 		  "https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/voterDetailsSave",
	// 		  requestOptions
	// 		);
	// 		const result = await response.json();
	// 		//setData(result);
	// 	  } catch (error) {
	// 		console.error(error);
	// 	  }
	// 	};

	// 	fetchData();
	//   }, []); 




	return (
		<div className="report_output bg-hero-pattern">
			<PrintComponent/>
			<section className="report_output_inside">



				{/* <!-- logo and barcode --> */}
				<section>
					<div className="flex justify-between mb-2">
						<a href='https://ceoelection-oldelectoralroll.jk.gov.in/evl/dashboard'>
							<Logo />
						</a>
						<div className='w-full ms-4 text-justify'>
							<p className="reporttemplate_1951 text-center font-semibold my-4 leading-4 uppercase">؁۱۹۵۱نقل فہرست رائے دہندگان مجلس آئین ساز جموں و کشمیر </p>
							<p className="text-center font-semibold mt-3 mb-1  leading-4 uppercase">EXTRACT COPY OF ELECTORAL ROLL FOR LEGISLATIVE ASSEMBLY <br></br> JAMMU AND KASHMIR</p>
							<p className="text-center mb-0 font-bold uppercase">Final Electoral Roll (1951)</p>
						</div>
						<img className="w-14 h-fit" src={Emblem_of_India} alt="" srcset="" />

						{/* <div className="header_print flex-col flex outline outline-offset-2">
						<label className="text-center bg-white bold" for="">FG5456RD</label>
					</div> */}
					</div>
				</section>



				<hr className=''></hr>
				{/* <!-- top fields --> */}
				<section className=" mt-3">
					{/* <div className="section_headings w-fit">
	  <h5 className="text-white text-lg font-semi bold m-0 px-1 w-max bg-hov-orange rounded-md reporttemplate_1951">Details Of Applicant</h5>
  </div> */}
					<div className="grid grid-cols-2 tezt-sm">

						{/* PATWAR HALQA  */}
						<div className="fields_print1 flex text-right justify-end">
							<div className='flex'>
								<p>{patwar_eng} <span className='reporttemplate_1951'>{patwar}</span></p>

							</div>
							<span className="mx-2">&#58;</span>
							<p className="font-bold text-right me-2">(Patwar Halqa)</p>
							<p className="font-bold text-right reporttemplate_1951">حلقہ پٹوار</p>
						</div>

						{/* tehsil  */}
						<div className="fields_print1 flex text-right justify-end">
							<div className='flex'>
								<p>{tehsileng} <span className='reporttemplate_1951'>{tehsil1}</span></p>
								{/* <p className='reporttemplate_1951'> جموں</p> */}
							</div>
							{/* <span className="mx-2">&#58;</span>selectedTehsil */}
							<p className="font-bold text-right me-2">(Tehsil)</p>
							<p className="font-bold text-right reporttemplate_1951">تحصیل</p>
						</div>

					</div>

					{/* moazaat (VILLAGE) */}
					<div className="fields_print1 pb-2 flex text-right justify-end my-2 border-b border-gray-400">
						<div className=''>
							<p>{mouzat_eng || null}<span className='reporttemplate_1951'>{mouzat || null}</span></p>
							{/* //	<p className='reporttemplate_1951'>موضعات:۱چک بھلوال۲،کڑنگیل۳،دہار دروچاں۳،برن۵،سیری پنڈتاں</p> */}
						</div>
						<span className="mx-2">&#58;</span>
						<p className="font-bold text-right me-2">(Mouzaat)</p>
						<p className="font-bold text-right  reporttemplate_1951">موضعات</p>

					</div>


				</section>



				{/* <!--english  table section  --> */}
				<div className='flex justify-end'>
					<p className='me-1 mb-1 text-right font-bold text-lg '>(Voters Detail)</p>
					<p className='reporttemplate_1951  mb-1 text-right ps-2 font-bold text-lg'>ووٹر کی تفصیلات</p>
				</div>
				<div className=" shadow-md sm:rounded-lg">
					<table className="w-full border border-b text-sm text-right rtl:text-right text-black dark:text-gray-400">
						<thead className="text-sm text-white bg-dark-blue">

							<tr className='text-right'>
								{/* Religion  */}
								<th scope="col" className="px-2 py-1 border"><span className='reporttemplate_1951'>مذہب</span> <br></br> (Religion)</th>
								{/* age  */}
								<th scope="col" className="px-2 py-1 border"><span className='reporttemplate_1951'>عمر</span> <br></br> (Age)</th>
								{/* father/husband name  */}
								<th scope="col" className="px-2 py-1 border"><span className='reporttemplate_1951'>باپ یا خاوند کا نام</span> <br></br> (Father/Husband Name)</th>
								{/* Electoral name  */}
								<th scope="col" className="px-2 py-1 border"><span className='reporttemplate_1951'>نام رائے دہندہ</span> <br></br> (Electoral Name)</th>
								{/* house number  */}
								<th scope="col" className="px-2 py-1 border"><span className='reporttemplate_1951'>نمبر خانہ</span> <br></br> (House No.)</th>
								{/* mohalla/ moza  */}
								<th scope="col" className="px-2 py-1 border"><span className='reporttemplate_1951'> موضع یا محلہ</span> <br></br> (Mohalla/Mozza)</th>
								{/* Voter sr. no  */}
								<th scope="col" className="px-2 py-1 border"><span className='reporttemplate_1951'>نمبر شمار</span> <br></br> (Voter Sr No.)</th>
							</tr>
						</thead>
						<tbody>
							{data.map((item, index) => (
								<React.Fragment key={index}>
									{/* Render Urdu data */}
									<tr
										className={
											index % 2 === 0
												? "reporttemplate_1951 odd:bg-gray-200 border-b text-black text-right"
												: "even:bg-gray-200 border-b text-black text-right reporttemplate_1951"
										}
									>
										<td className="px-2 py-1 border">{item.urdudata.religion_urdu}</td>
										<td className="px-2 py-1 border">{item.urdudata.age}</td>
										<td className="px-2 py-1 border">{item.urdudata.parentName_urdu || "N/A"}</td>
										<td className="px-2 py-1 border">{item.urdudata.electronName_urdu}</td>
										<td className="px-2 py-1 border">{item.urdudata.houseNo_urdu}</td>
										<td className="px-2 py-1 border">{item.urdudata.mohalla_urdu}</td>
										<td className="px-2 py-1 border">{item.urdudata.voterSNo_urdu}</td>
									</tr>
									{/* Render English data */}
									<tr
										className={
											index % 2 === 0
												? "even:bg-gray-200 border-b text-black text-right"
												: "odd:bg-gray-200 border-b text-black text-right"
										}
									>
										<td className="px-2 py-1 border">{item.englishdata.religion_english}</td>
										<td className="px-2 py-1 border">{item.englishdata.age_english}</td>
										<td className="px-2 py-1 border">{item.englishdata.parentName_english || "N/A"}</td>
										<td className="px-2 py-1 border">{item.englishdata.electronName_english}</td>
										<td className="px-2 py-1 border">{item.englishdata.houseNo_english}</td>
										<td className="px-2 py-1 border">{item.englishdata.mohalla_english}</td>
										<td className="px-2 py-1 border">{item.englishdata.voterSNo_english}</td>
									</tr>
								</React.Fragment>
							))}



						</tbody>
					</table>
				</div>


				{/* below table fields  */}
				<div className="row flex mt-2 px-2 border-t border-gray-400">
					{/* name of applicant */}
					<div className="fields_print1 flex text-right justify-end my-2 w-1/2">
						<div className='flex'>
							<p>{full_name || fullname}</p>
							{/* <p className='reporttemplate_1951'>راجو</p> */}
						</div>
						<span className="mx-2">&#58;</span>
						<p className="font-bold text-right me-2">(Name of Applicant)</p>
						<p className="font-bold text-right reporttemplate_1951">نام سائیل</p>
					</div>
					{/* Dispatch Number */}
					<div className="fields_print1 text-right justify-end my-2 w-1/2">
						{/* <div className='flex gap-2'>

</div> */}
						{/* <span className="mx-2">&#58;</span> */}
						<div className='flex justify-end'>
							<p className="font-bold text-right me-2">(Dispatch Number)</p>
							<p className="font-bold text-right reporttemplate_1951">ڈسپیچ نمبر</p>
						</div>
						<div className='flex justify-end'>
							<p>{Dispatchnumber}</p>

							{/* //<p className='reporttemplate_1951'>{Dispatchnumberurdu}</p> */}
						</div>

					</div>
				</div>
				<div className="row flex mt-0 px-2 pt-1 border-t border-gray-400">
					{/* date of issue */}
					<div className="fields_print1 text-right justify-end my-2 w-1/2">
						<div className='flex justify-end'>
							<p className="font-bold text-base text-right me-2">(Date of Issue)</p>
							<p className="font-bold text-right reporttemplate_1951">تاریخ تقسیم نقل</p>
							{/* <span className="mx-2">&#58;</span> */}
						</div>
						<div className='flex justify-end'>
							<p className='reporttemplate_1951'>{docDate}</p>
							<p>{currentDateurdu} </p>

						</div>
					</div>
					{/* date of application */}
					<div className="fields_print1 text-right justify-end my-2 w-1/2">
						<div className='flex justify-end'>
							<p className="font-bold text-right me-2">(Date of Application)</p>
							<p className="font-bold text-right reporttemplate_1951">درخواست کی تاریخ</p>
							{/* <span className="mx-2">&#58;</span> */}
						</div>
						<div className='flex justify-end'>
							<p className='reporttemplate_1951'>{docDate}</p>
							<p>{currentDateurdu} </p>
						</div>
					</div>
				</div>
				<div className="row flex mt-0 px-2 pt-1 border-t border-gray-400">
					{/* transaction number */}
					<div className="fields_print1 flex text-right justify-end my-2 w-1/2">
						<div className='flex'>
						<p>{transactionId}</p>
							<p className='reporttemplate_1951'>۱۲۳۴۵٦۷</p>
						</div>
						<span className="mx-2">&#58;</span>
						<p className="font-bold text-right me-2">(Transaction No.) </p>
						<p className="font-bold text-right reporttemplate_1951">ٹرانسزکشن نمبر</p>
					</div>
					{/* fees detail */}
					<div className="fields_print1 flex text-right justify-end my-2 w-1/2">
						<div className='flex'>
							<p>(20Rs)</p>
							<p className='reporttemplate_1951'>روپے </p>
							<p className='reporttemplate_1951'><span>۲۰</span></p>
						</div>
						<span className="mx-2">&#58;</span>
						<p className="font-bold text-right me-2">(Fees)</p>
						<p className="font-bold text-right reporttemplate_1951">اجرت</p>
					</div>
				</div>


				{/* purpose of extract  */}
				<div className='pt-2 border-t border-gray-400'>
					<div className="fields_print1 flex text-right justify-end mx-2 my-1 ">
						<div className='flex'>
							<p>{purposeDocuments}</p>
							{/* <p className='reporttemplate_1951'>جائیداد کی رجسٹریشن کے لیے</p> */}
						</div>
						<span className="mx-2">&#58;</span>
						<p className="font-bold text-right me-2">(Purpose of Extract)</p>
						<p className="font-bold text-right reporttemplate_1951">نقل کس واسطے درکار ہے </p>
					</div>
				</div>

				{/* Election commissioner of Jammu and Kashmir government */}
				<div className="flex flex-col fields_print1 justify-center gap-4 mt-5">
					<p className="font-bold uppercase mb-0">Election commissioner of Jammu and Kashmir government</p>
					<p className="font-bold reporttemplate_1951 ">الیکشن کمیشنر ریاست جموں و کشمیر گورنمنٹ</p>
				</div>

				{/* original extract section  */}
				<section className='h-full'>
					<div className="mb-2 flex justify-end">
						<p className="text-right reporttemplate_1951 text-white text-sm m-0 px-1 mt-2 bg-hov-orange rounded-md py-1">(Original Document) اصل دستاویز
						</p>
					</div>
					<div className='flex justify-between'>

						<div className="header_print flex-col flex place-content-end outline-offset-2 w-min">
							<img className="border-2 border-gray-600" src={`data:image/png;base64,${qrfetch}`} alt="QR Code" />
							<label className="text-center text-sm border-2 border-gray-600 bg-white bold text-nowrap" for=""><span>UID-</span> {familyIdsenc}</label>
						</div>
						<div className='w-1/2 h-full'>


							{fetchFamilyImglist.map((imgData, index) => (
								<img
									key={index}
									className="border-2 border-gray-600"
									src={`data:image/png;base64,${imgData.data}`}
									alt={`QR Code ${index}`}
								/>
							))}

							{/* <img className="border-2 border-gray-600" src={`data:image/png;base64,${fetchFamilyImg}`} alt="QR Code" /> */}

					
							{/* //<img src={Sample_list} alt="" srcset="" /> */}
							<p className='text-right font-bold reporttemplate_1951 mt-3 mb-1'>جاری کردہ چیف الیکٹورل آفیسر،جموں و کشمیر </p>
							<p className='text-right font-bold'>ISSUED BY: CHIEF ELECTORAL OFFICER,  J&K</p>
						</div>
					</div>


				</section>


				{/* <!-- bottom fields --> */}
				<section className="my-3" id="your-content-div-id">
					{/* terms and condition  */}
					<div className="flex justify-end mb-2">
						<h5 className="reporttemplate_1951 text-white text-sm m-0 p-1 bg-hov-orange rounded-md py-1">(Terms & Conditions) شرائط و ضوابط </h5>
					</div>
					<div >
						<p className="m-0 text-right pe-3 bg-red-200 py-1 border-e-8 border-red-700 text-xs">(In order to check or verify the authenticity of data, kindly scan the QR code.)  <span className='reporttemplate_1951'> ڈیٹا کی صداقت کی جانچ یا تصدیق کرنے کے لیے، برائے مہربانی کیو آر کوڈ کو اسکین کریں۔</span></p>
						<p className="m-0 text-right pe-3 bg-red-200 py-1 border-e-8 border-red-700 text-xs">(This is a digitally issued document, no physical signature is required.)  <span className='reporttemplate_1951'>یہ ڈیجیٹل طور پر جاری کردہ دستاویز ہے، کسی دستخط کی ضرورت نہیں ہے۔</span></p>
					</div>

				</section>

				<div className="flex justify-center gap-4 my-4">
					<button className="button btn_print cursor-pointer group relative flex gap-1.5 px-8 py-2 bg-black bg-opacity-80 text-[#f1f1f1] rounded-xl hover:bg-opacity-70 transition font-semibold shadow-md" onClick={() => printDocument()}>PRINT</button>
					<button className="button btn_print cursor-pointer group relative flex gap-1.5 px-8 py-2 bg-black bg-opacity-80 text-[#f1f1f1] rounded-xl hover:bg-opacity-70 transition font-semibold shadow-md" onClick={() => window.print()}>DOWNLOAD</button>
				</div>
			</section>
		</div>
	);
};

export default ReportTemplate_1951_urdu_english;