import React, { useState, useEffect } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import Logo from '../components/Logo';
import Barcode from '../assets/barcode.png';
import Emblem_of_India from '../assets/Emblem_of_India.png';
import Sample_list from '../assets/data_1957.jpeg';

const ReportTemplate_1957 = () => {
	
	const navigate = useNavigate();


	const [data, setData] = useState([]);
const [tehsil1, setTehsil1] = useState("");

	const [patwar, setpatwar] = useState("");

	const [consistencyeng, setconsistencyeng] = useState("");

	const [consistencyurdu, setconsistencyurdu] = useState("");

	const [districteng, setDistricteng] = useState("");

	const [districturdu, setDistricturdu] = useState("");

	const [mouzat, setmouzat] = useState("");


	const [tehsileng, setTehsileng] = useState("");

	const [patwar_eng, setpatwar_eng] = useState("");


	const [mouzat_eng, setmouzat_eng] = useState("");


	const [fetchFamilyImg, setfetchFamilyImg] = useState("");

	const [fetchFamilyImglist, setfetchFamilyImglist] = useState([]);

	const [qrfetch, setqrfetch] = useState("");


	const [familyID, setfamilyID] = useState("");



	

	const [gendereng, setgendereng] = useState("");

	const [genderurdu, setgenderurdu] = useState("");
	
	const [purposeDocuments, setpurposeDocuments] = useState("");
	
	const [userID, setUserID] = useState("");


	
	const [docDate, setDocDate] = useState("");
	const [currentDateurdu, setcurrentDateurdu] = useState("");

	
	const [mobilenumber, setmobilenumber] = useState("");


	const [fullname, setfullname] = useState("");

	const familyIdsenc1 =sessionStorage.getItem('familyId1957')

	const [transactionId, settransactionId] = useState("");



	//console.log(familyIdsenc)
	var full_name;


	full_name = sessionStorage.getItem("firstName")

	const urlParams = new URLSearchParams(window.location.search);
	const familyIdsenc = urlParams.get('familyId');

	const Dispatchnumber = familyIdsenc.split('FAM-');

	const qrcodes = sessionStorage.getItem("qrcodeimg")

	console.log("qrshow===>", qrcodes);

	const mobilu = urlParams.get('currentUser');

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
					"https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/getdataUrduEng1957",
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
                setDistricteng(engDatas.district_eng)
				setconsistencyeng(engDatas.constitution_eng)
				setmouzat_eng(engDatas.mohalla_english)
				setpatwar_eng(engDatas.patwar_eng)
				setgendereng(engDatas.gender_eng)

				setTehsil1(urduDatas.tehsil);
				setpatwar(urduDatas.patwar)
				setmouzat(urduDatas.mohalla_urdu)
				setgenderurdu(urduDatas.gender_urdu)
				setDistricturdu(urduDatas.district_urdu)

				setconsistencyurdu(urduDatas.constitution_urdu)

				console.log(tehsil1);
			} catch (error) {
				console.error(error);
			}
		};

		fetchData();
	}, []);


	return (
		<>
			<section className="top_sec">

			</section>

			{/* <!-- logo and barcode --> */}
			<section>
				<div className="flex justify-between mb-2">
					<Logo />
					<div className='w-full ms-4 text-justify'>
						<p className="reporttemplate_1951 text-center font-semibold my-4 leading-4 uppercase">نقل فہرست رائیے دہندگان مجلس قانون ساذ ریاست جمّوں و کشمیر ؀۱۹۵۷
						</p>
						<p className="text-center font-bold my-3  leading-4 uppercase">JAMMU AND KASHMIR LEGISLATIVE ASSEMBLY ELECTORAL ROLL (1957)
						</p>
						{/* <p className="text-center mb-0 font-bold uppercase">Legislative assembly electoral roll (1957)</p> */}
					</div>
					<img className="w-14 h-fit" src={Emblem_of_India} alt="" srcset="" />
				</div>
			</section>



			{/* <!-- top fields --> */}
			<section className="mt-5">
				{/* tehsil  */}
				<div className="fields_print1 flex text-right justify-end">
					<div className='flex gap-2'>
					<p>{tehsileng} <span className='reporttemplate_1951'>{tehsil1}</span></p>

					</div>
					<span className="mx-2">&#58;</span>
					<p className="font-bold text-right me-2">(Tehsil)</p>
					<p className="font-bold text-right reporttemplate_1951">ہند وا رہ</p>
				</div>


				<div className="grid grid-cols-2 tezt-sm mt-2">

					{/* constituency  */}
					<div className="fields_print1 flex text-right justify-end">
						<div className='flex gap-2'>
							<p>{consistencyeng}</p>
							<p className='reporttemplate_1951'>{consistencyurdu}</p>
						</div>
						<span className="mx-2">&#58;</span>
						<p className="font-bold text-right me-2">(Constituency)</p>
						<p className="font-bold text-right reporttemplate_1951">حلقہ انتخاب</p>
					</div>
					{/* PATWAR HALQA  */}
					<div className="fields_print1 flex text-right justify-end">
						<div className='flex gap-2'>
						<p>{patwar_eng} <span className='reporttemplate_1cd951'>{patwar}</span></p>

						</div>
						<span className="mx-2">&#58;</span>
						<p className="font-bold text-right me-2">(Patwar Halqa)</p>
						<p className="font-bold text-right reporttemplate_1951">حلقہ پٹوار</p>
					</div>
				</div>

				{/* moazaat (VILLAGE) */}
				<div className="fields_print1 pb-2 flex text-right justify-end my-2 border-b border-gray-400">
					<div className=''>
					<p>{mouzat_eng} <span className='reporttemplate_1951'>{mouzat}</span></p>

					</div>
					<span className="mx-2">&#58;</span>
					<p className="font-bold text-right me-2">(Mouzaat)</p>
					<p className="font-bold text-right  reporttemplate_1951">موضعات</p>

				</div>



				<div className="flex mt-0 px-2  ">
					{/* Mohalla/Mozza */}
					<div className="fields_print1 text-right justify-end my-2 w-1/4">
						<div className='flex justify-end'>
							<p className="font-bold text-right me-2">(Mohalla/Mozza)</p>
							<p className="font-bold text-right reporttemplate_1951">نام موضع /محلہ</p>
						</div>
						<div className='flex justify-end gap-3'>
						<p>{mouzat_eng} <span className='reporttemplate_1951'>{mouzat}</span></p>

						</div>
					</div>
					{/* Patwar halqa/ ward */}
					<div className="fields_print1 text-right justify-end my-2 w-1/3">
						<div className='flex justify-end'>
							<p className="font-bold text-right me-2">(Patwar Halqa/Ward)</p>
							<p className="font-bold text-right reporttemplate_1951">حلقہ پٹوار/وارڈ</p>
						</div>
						<div className='flex justify-end gap-3'>
						<p>{patwar_eng} <span className='reporttemplate_1951'>{patwar}</span></p>

						</div>
					</div>
					{/* Tehsil */}
					<div className="fields_print1 text-right justify-end my-2 w-1/5">
						<div className='flex justify-end'>
							<p className="font-bold text-right me-2">(Tehsil)</p>
							<p className="font-bold text-right reporttemplate_1951">تحصیل</p>
						</div>
						<div className='flex justify-end gap-3'>
						<p>{tehsileng} <span className='reporttemplate_1951'>{tehsil1}</span></p>

						</div>
					</div>
					{/* District */}
					<div className="fields_print1 text-right justify-end my-2 w-1/5">
						<div className='flex justify-end'>
							<p className="font-bold text-base text-right me-2">(District)</p>
							<p className="font-bold text-right reporttemplate_1951">ضلع</p>
						</div>
						<div className='flex justify-end gap-3'>
							<p>{districteng}</p>
							<p className='reporttemplate_1951'>{districturdu}</p>
						</div>
					</div>
				</div>



			</section>

			{/* <!-- table section  --> */}
			<div className="shadow-md sm:rounded-lg mt-3">
  <table className="w-full text-sm text-left rtl:text-right text-black dark:text-gray-400">
    <thead className="text-sm text-white bg-dark-blue">
      <tr className='text-right'>
        {/* Remarks */}
        <th scope="col" className="px-2 py-1 border"><span className='reporttemplate_1951'>کیفیت</span> <br /> (Remarks)</th>
        {/* Age */}
        <th scope="col" className="px-2 py-1 border"><span className='reporttemplate_1951'>عمر</span> <br /> (Age)</th>
        {/* Gender */}
        <th scope="col" className="px-2 py-1 border"><span className='reporttemplate_1951'>جنس</span> <br /> (Gender)</th>
        {/* Father/Husband/Mother Name */}
        <th scope="col" className="px-2 py-1 border"><span className='reporttemplate_1951'>باپ/خاوند/ماں کا نام</span> <br /> (Father/Husband/Mother Name)</th>
        {/* Voter Name */}
        <th scope="col" className="px-2 py-1 border"><span className='reporttemplate_1951'>نام رائےدھندھ</span> <br /> (Voter Name)</th>
        {/* House Number */}
        <th scope="col" className="px-2 py-1 border"><span className='reporttemplate_1951'>نمبر خانہ</span> <br /> (House Number)</th>
        {/* Voter Sr No. */}
        <th scope="col" className="px-2 py-1 border"><span className='reporttemplate_1951'>نمبر شمار</span> <br /> (Voter Sr No.)</th>
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <React.Fragment key={index}>
          {/* Render Urdu data */}
          <tr
            className={index % 2 === 0
              ? "reporttemplate_1951 odd:bg-gray-200 border-b text-black text-right"
              : "even:bg-gray-200 border-b text-black text-right reporttemplate_1951"
            }
          >
            <td className="px-2 py-1 border">b</td>
            <td className="px-2 py-1 border">{item.urdudata.age}</td>
            <td className="px-2 py-1 border">{item.urdudata.gender_urdu}</td>
            <td className="px-2 py-1 border">{item.urdudata.parentName_urdu || "N/A"}</td>
            <td className="px-2 py-1 border">{item.urdudata.electronName_urdu}</td>
            <td className="px-2 py-1 border">{item.urdudata.houseNo_urdu}</td>
            <td className="px-2 py-1 border">{item.urdudata.voterSNo_urdu}</td>
          </tr>
          {/* Render English data */}
          <tr
            className={index % 2 === 0
              ? "even:bg-gray-200 border-b text-black text-right"
              : "odd:bg-gray-200 border-b text-black text-right"
            }
          >
            <td className="px-2 py-1 border">b</td>
            <td className="px-2 py-1 border">{item.englishdata.age_english}</td>
            <td className="px-2 py-1 border">{item.englishdata.gender_eng}</td>
            <td className="px-2 py-1 border">{item.englishdata.parentName_english || "N/A"}</td>
            <td className="px-2 py-1 border">{item.englishdata.electronName_english}</td>
            <td className="px-2 py-1 border">{item.englishdata.houseNo_english}</td>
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
            <div className="flex">
			<p>{full_name || fullname}</p>
              {/* <p className='reporttemplate_1951'>راجو</p> */}
            </div>
            <span className="mx-2">&#58;</span>
            <p className="font-bold text-right me-2">(Name of Applicant)</p>
            <p className="font-bold text-right reporttemplate_1951">
              نام سائیل
            </p>
          </div>
          {/* Dispatch Number */}
          <div className="fields_print1 text-right justify-end my-2 w-1/2">
            <div className="flex justify-end">
              <p className="font-bold text-right me-2">(Dispatch Number)</p>
              <p className="font-bold text-right reporttemplate_1951">
                ڈسپیچ نمبر
              </p>
            </div>
            <div className="flex justify-end">
              <p>{Dispatchnumber}</p>
              <p className="reporttemplate_1951">۱۲۳۴۵٦۷</p>
            </div>
          </div>
        </div>
        <div className="row flex mt-0 px-2 pt-1 border-t border-gray-400">
          {/* date of issue */}
          <div className="fields_print1 text-right justify-end my-2 w-1/2">
            <div className="flex justify-end">
              <p className="font-bold text-base text-right me-2">
                (Date of Issue)
              </p>
              <p className="font-bold text-right reporttemplate_1951">
                تاریخ تقسیم نقل
              </p>
              {/* <span className="mx-2">&#58;</span> */}
            </div>
            <div className="flex justify-end gap-2">
              <p>{docDate} </p>
              <p className="reporttemplate_1951">{currentDateurdu}</p>
            </div>
          </div>
          {/* date of application */}
          <div className="fields_print1 text-right justify-end my-2 w-1/2">
            <div className="flex justify-end">
              <p className="font-bold text-right me-2">(Date of Application)</p>
              <p className="font-bold text-right reporttemplate_1951">
              تاریخ گزارنے سوال
              </p>
              {/* <span className="mx-2">&#58;</span> */}
            </div>
            <div className="flex justify-end gap-2">
              <p>{docDate} </p>
              <p className="reporttemplate_1951">{currentDateurdu}</p>
            </div>
          </div>
        </div>
        <div className="row flex mt-0 px-2 pt-1 border-t border-gray-400">
          {/* transaction number */}
          <div className="fields_print1 flex text-right justify-end my-2 w-1/2">
            <div className="flex">
			<p>{transactionId} </p>
              <p className="reporttemplate_1951">۱۲۳۴۵٦۷</p>
            </div>
            <span className="mx-2">&#58;</span>
            <p className="font-bold text-right me-2">(Transaction No.) </p>
            <p className="font-bold text-right reporttemplate_1951">
              ٹرانسزکشن نمبر
            </p>
          </div>
          {/* fees detail */}
          <div className="fields_print1 flex text-right justify-end my-2 w-1/2">
            <div className="flex">
              <p>(20Rs)</p>
              <p className="reporttemplate_1951">روپے </p>
              <p className="reporttemplate_1951">
                <span>۲۰</span>
              </p>
            </div>
            <span className="mx-2">&#58;</span>
            <p className="font-bold text-right me-2">(Fees)</p>
            <p className="font-bold text-right reporttemplate_1951">اجرت</p>
          </div>
        </div>

        {/* purpose of extract  */}
        <div className="pt-2 border-t border-gray-400">
          <div className="fields_print1 flex text-right justify-end mx-2 my-1 ">
            <div className="flex">
			<p>{purposeDocuments} </p>
              <p className="reporttemplate_1951">جائیداد کی رجسٹریشن کے لیے</p>
            </div>
            <span className="mx-2">&#58;</span>
            <p className="font-bold text-right me-2">(Purpose of Extract)</p>
            <p className="font-bold text-right reporttemplate_1951">
              نقل کس واسطے درکار ہے{" "}
            </p>
          </div>
        </div>

			{/* Election commissioner of Jammu and Kashmir government */}
			<div className="flex fields_print1 justify-center gap-10 mt-5">
				<p className="font-bold uppercase">Election commissioner of Jammu and Kashmir government</p>
				<p className="font-bold reporttemplate_1951 my-2">الیکشن کمیشنر ریاست جموں و کشمیر گورنمنٹ</p>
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
				{/* <div>
					<p className="m-0 text-right ps-4 bg-red-200 py-2 border-l-8 border-red-700 text-xs"><span> 1. This document is legally binding and authentic. <br /> 2. This is a digitally issued document, no physical signature is required.</span></p>
				</div> */}
				<div >
					<p className="m-0 text-right pe-3 bg-red-200 py-1 border-e-8 border-red-700 text-xs">(In order to check or verify the authenticity of the data, kindly scan the QR code)  <span className='reporttemplate_1951'> ڈیٹا کی صحیح تصدیق یا جانچ کے لئے برائے مہربانی یہ کیو آر کوڈ اسکین کریں۔</span></p>
					<p className="m-0 text-right pe-3 bg-red-200 py-1 border-e-8 border-red-700 text-xs">(This is a digitally issued document, no physical signature is required.)  <span className='reporttemplate_1951'>یہ ڈیجیٹل طور پر جاری کردہ دستاویز ہے، کسی دستخط کی ضرورت نہیں ہے۔</span></p>
				</div>

			</section>

			<div className="flex justify-center gap-4 my-4">
				<button className="button btn_print cursor-pointer group relative flex gap-1.5 px-8 py-2 bg-black bg-opacity-80 text-[#f1f1f1] rounded-xl hover:bg-opacity-70 transition font-semibold shadow-md" onClick={() => window.print()}>PRINT</button>
				<button className="button btn_print cursor-pointer group relative flex gap-1.5 px-8 py-2 bg-black bg-opacity-80 text-[#f1f1f1] rounded-xl hover:bg-opacity-70 transition font-semibold shadow-md" onClick={() => window.print()}>DOWNLOAD</button>
			</div>
		</>
	);
};

export default ReportTemplate_1957;