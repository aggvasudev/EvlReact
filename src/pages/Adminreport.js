import React, { useState, useEffect } from 'react';
import DatePickerc from '../components/Datepicker'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import Logo from '../components/Logo'
import Reporttable from '../components/Reporttable'
// import main from '../assets/JS/main';
import { FaUsers } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { IoMdWallet } from "react-icons/io";
import { FaUserCircle } from "react-icons/fa";
import { IoIosSettings } from "react-icons/io";
import { IoNotifications } from "react-icons/io5";
import { FaCheck } from "react-icons/fa";



function Adminreport() {

	const [fromdate, setfromdate] = useState(new Date());
	const [todate, settodate] = useState(new Date());

	const [voterData, setvoterData] = useState([]);


	const [district, setDistrict] = useState('');

	const [selectedpurpose, setselectedpurpose] = useState('');



	const [consituency, setconsituency] = useState('');

	const [years, setyears] = useState('');

	const [districtlist, setDistrictlist] = useState([]);
	const [consituencylist, setConsituencylist] = useState([]);

	const handlepurposechange = async (event) => {
		const value = event;
		setselectedpurpose(value);


	}


	const handleYearchange = async (event) => {
		const value = event;
		setyears(value);

	}
	// const handletdistrictChange= async (event) => {
	// 	const value = event;
	//     setDistrict(value);


	//     try {
	//         // const myHeaders = new Headers();
	//         // myHeaders.append("Authorization",   "Bearer "+sessionStorage.getItem("token"));
	//         // myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");

	//         const formdata = new FormData();
	//         formdata.append("district", district);


	//         const requestOptions = {
	//             method: "POST",
	//             body: formdata,
	//             // headers: myHeaders,
	//             redirect: "follow"
	//         };
	//                const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/getConstituency", requestOptions);
	//             const result = await response.json(); // Assuming the response is JSON


	//             setConsituencylist(result);

	//     } catch (error) {
	//         console.error(error);
	//         // Handle synchronous errors here if needed
	//     }



	// };


	// useEffect(() => {

	//     const fetchData = async () => {

	//         try {

	//     //   const myHeaders = new Headers();
	//     //   myHeaders.append("Authorization",   "Bearer "+sessionStorage.getItem("token"));
	//     //   myHeaders.append("Cookie", "JSESSIONID=1D0BFF5A47349999A83B09B1654FF00E");
	//             const formdata = new FormData();


	//             const requestOptions = {
	//                 method: "POST",
	//                 body: formdata,
	//                 // headers: myHeaders,
	//                 redirect: "follow"
	//             };
	//             const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/getDistConst", requestOptions);
	//             const result = await response.json();
	//           //  setMohalla(result);
	// 			setDistrictlist(result)
	// 			setConsituencylist(result)
	//         } catch (error) {
	//             console.error(error);
	//             // Handle synchronous errors here if needed
	//         }
	//     };

	//     fetchData();


	// },[]);


	const handledownloadfile = async (event) => {

		console.log("From Date:", fromdate);

		const date = new Date(fromdate);
		const day = date.getDate();
		const month = date.getMonth() + 1;
		const year = date.getFullYear();


		const formattedDate = `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;

		console.log("To form:", formattedDate); // Output: "06/11/2024"

		const date1 = new Date(todate);
		const day1 = date1.getDate();
		const month1 = date1.getMonth() + 1;
		const year1 = date1.getFullYear();


		const todDates = `${year1}-${month1.toString().padStart(2, '0')}-${day1.toString().padStart(2, '0')}`;

		console.log("To Date:", todDates);

		const formdata = new FormData();
		if (years == "") {
			alert("years mendatory")
			return
		}

		formdata.append("year", years);
		formdata.append("purpose", selectedpurpose);
		formdata.append("startDate", formattedDate);
		formdata.append("endDate", todDates);
		formdata.append("status", "2");
		try {
			const requestOptions = {
				method: "POST",
				body: formdata,
				//   headers: myHeaders,
				redirect: "follow"
			};
			const response = await fetch(
				"https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/findVoterPurposeYear",
				requestOptions
			);
			const result = await response.json();
			//setData(result);
			setvoterData(result.listvoter)

			if (result.url) {
				// Trigger file download
				window.open(result.url);
			}
		} catch (error) {
			console.error(error);
		}





	}


	const handlefilyeryAdmin = async (event) => {


		console.log("From Date:", fromdate);

		const date = new Date(fromdate);
		const day = date.getDate();
		const month = date.getMonth() + 1;
		const year = date.getFullYear();


		const formattedDate = `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;

		console.log("To form:", formattedDate); // Output: "06/11/2024"

		const date1 = new Date(todate);
		const day1 = date1.getDate();
		const month1 = date1.getMonth() + 1;
		const year1 = date1.getFullYear();


		const todDates = `${year1}-${month1.toString().padStart(2, '0')}-${day1.toString().padStart(2, '0')}`;

		console.log("To Date:", todDates);

		const formdata = new FormData();
		if (years == "") {
			alert("years mendatory")
			return
		}

		formdata.append("year", years);
		formdata.append("purpose", selectedpurpose);
		formdata.append("startDate", formattedDate);
		formdata.append("endDate", todDates);
		formdata.append("status", "1");
		try {
			const requestOptions = {
				method: "POST",
				body: formdata,
				//   headers: myHeaders,
				redirect: "follow"
			};
			const response = await fetch(
				"https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/findVoterPurposeYear",
				requestOptions
			);
			const result = await response.json();
			//setData(result);
			setvoterData(result.listvoter)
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



						<Link to="/evl/Adminlogin2" >
							<button className="middle none font-sans font-bold center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-blue-gray-500/10 active:bg-blue-gray-500/30 hidden items-center gap-1 px-4 xl:flex" type="button">
								<FaUserCircle size={17} className="mr-1 text-white" />Sign In </button>
							<button className="relative middle none font-sans font-medium text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none w-10 max-w-[40px] h-10 max-h-[40px] rounded-lg text-xs text-white hover:bg-blue-gray-500/10 active:bg-blue-gray-500/30 grid xl:hidden" type="button">
								<span className="absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2 text-white">
									<IoIosSettings size={17} className="" />
								</span>
							</button>
						</Link>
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


			<div className="mt-12">
				{/* <!-- component --> */}
				<div className="bg-white p-8 rounded-md w-full ">
					<div className='text-center'>
						<h2 className="text-gray-600 font-semibold">Report table</h2>
						<span className="text-xs">Filter and export as per requirment</span>
					</div>
					<div className=" flex items-center justify-between mt-5">
						<div>
							<select id="year" value={years} onChange={(event) => handleYearchange(event.target.value)} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
								<option selected>Select Year</option>
								<option value="1951">1951</option>
								<option value="1957">1957</option>
								<option value="1971">1971</option>
								<option value="2008">2008</option>
							</select>
						</div>
						<div>
							<select value={selectedpurpose} onChange={(event) => handlepurposechange(event.target.value)}

								className="px-2 border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block w-44">
								<option value="" disabled>
									Select purpose name
								</option>
								<option>Domicile Certificate</option>
								<option>Property Registration</option>
								<option>Caste certificate </option>
								<option>Date of Birth Certificate</option>
								<option>Compensation for Refuge(NPR)</option>
								<option>Other/Personal</option>
							</select>
						</div>
						<div>
							{/* <select id="countries"
							value={consituency}

							onChange={(event) => handletdconsituencyChange(event.target.value)} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
								<option selected>Select Constituency</option>
								

								<option value="" disabled>
								Select Constituency
                                    </option>
                                    {consituencylist.map((consituencylist, index) => (
                                        <option key={index} value={consituencylist.consistency}>
                                            {consituencylist.consistency}
                                        </option>
                                    ))}

							</select> */}
						</div>
						<DatePickerc fromdate={fromdate}
							setfromdate={setfromdate}
							todate={todate}
							settodate={settodate} />
						<div className="flex gap-1">
							<div>
								<button onClick={handlefilyeryAdmin} className="bg-indigo-600 px-2 py-2 rounded-md text-white font-semibold tracking-wide cursor-pointer">
									Get report
								</button>
							</div>
							{/* <div>
								<button onClick={handledownloadfile} className="bg-indigo-600 px-2 py-2 rounded-md text-white font-semibold tracking-wide cursor-pointer">
									Get download
								</button>
							</div> */}
						</div>

					</div>
					<div>
						<div className="-mx-4 sm:-mx-8 px-4 sm:px-8 py-4 overflow-x-auto">
							<div className="inline-block min-w-full shadow rounded-lg overflow-hidden">
								<Reporttable voterData={voterData} />

							</div>
						</div>
					</div>
				</div>
			</div>

		</div>
	)
}

export default Adminreport