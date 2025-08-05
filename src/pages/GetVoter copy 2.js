import React, { useState, useEffect } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import Footer from '../components/Footer'
import DropdownWithFilter from '../components/filter'
import Layout from './Layout';
// import Dropdown from '../components/Dropdown';
// import GetVoterPay from './GetVoterPay';
// import NextComponent from './NextComponent';

function GetVoter() {
    const [selectedValue, setSelectedValue] = useState('');

    // const handleDropdownChange = (value) => {
    //   setSelectedValue(value);
    // };
    const [selectedDiv, setSelectedDiv] = useState('');

    const [tehsils, setTehsils] = useState([]);


    const [selectedPatwar, setSelectedPatwar] = useState('');

    const [selectedTehsil, setSelectedTehsil] = useState('');
    const [tehsilValue, setTehsilValue] = useState('');
    const [patwar, setPatwar] = useState([]);
    const [votername, setVotername] = useState([]);


    const [mohalla, setMohalla] = useState([]);

    const [familDetails, setFamilDetails] = useState([]);



    const [selectedvoter, setSelectedvoter] = useState('');

    const [selectedMohalla, setSelectedMohalla] = useState('');

    const [selectedSinorParent, setselectedSinorParent] = useState('');

    const [selectedRelationship, setSelectedRelationship] = useState('');




    const [sinorParent, setSinorParent] = useState([]);



    const handletehsil = (event) => {
        setSelectedTehsil(event.target.value);
        console.log(selectedPatwar);
    }


    const handlePatwarChange = (event) => {
        setSelectedPatwar(event.target.value);
        console.log(selectedPatwar);

    };


    const handlevoternameChange = async (event) => {

        const value = event;
        console.log(value);
        setSelectedvoter(value)

        console.log(value);


        try {
            const formdata = new FormData();
            formdata.append("familyId", value);
            const requestOptions = {
                method: "POST",
                body: formdata,
                redirect: "follow"
            };
            const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/getfamilyDetailsById", requestOptions);
            const result = await response.json(); // Assuming the response is JSON
            setFamilDetails(result);

            //setSinorParent(result.relationship);
        } catch (error) {

        }

    }



    


    const handleparentname = async (event) => {
        const selectedValues = event;

        // Split the selected value by comma to get id and relationship separately
        const [id, relationship] = selectedValues.split(',');
        const famid = id;
        const rel = relationship
        setselectedSinorParent(rel)
        //  setSelectedRelationship(relationship);

        console.log(rel);


        try {
            const formdata = new FormData();
            formdata.append("familyId", famid);
            formdata.append("relationship", rel);

            const requestOptions = {
                method: "POST",
                body: formdata,
                redirect: "follow"
            };
            if (requestOptions != null) {

                const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/findByparent", requestOptions);
                const result = await response.json(); // Assuming the response is JSON


                setFamilDetails(result);
            }
            else {
                alert(formdata);
            }
        } catch (error) {
            console.error(error);
            // Handle synchronous errors here if needed
        }


    };


    const handlemohallaChange = async (event) => {

        const value = event;
        setSelectedMohalla(value)
        // setSelectedMohalla(event.target.value);
        console.log(value); // This will log the previous value, not the updated one


        try {
            const formdata = new FormData();
            formdata.append("tehsil", selectedTehsil);
            formdata.append("patwari", selectedPatwar);
            formdata.append("mohallal", value);

            const requestOptions = {
                method: "POST",
                body: formdata,
                redirect: "follow"
            };
            if (tehsils != null && patwar != null && mohalla != null) {

                const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/getfamilyDetails", requestOptions);
                const result = await response.json(); // Assuming the response is JSON


                setFamilDetails(result);
            }
            else {
                alert(formdata);
            }
        } catch (error) {
            console.error(error);
            // Handle synchronous errors here if needed
        }


        //  await secondMethod(); // Wait for secondMethod() to complete
        // Any code that needs to run after secondMethod() completes can be placed here
    };
    const secondMethod = async () => {
        // Function body of secondMethod
        // Add your logic here

        try {
            const formdata = new FormData();
            formdata.append("tehsil", selectedTehsil);
            formdata.append("patwari", selectedPatwar);
            formdata.append("mohallal", selectedMohalla);

            const requestOptions = {
                method: "POST",
                body: formdata,
                redirect: "follow"
            };
            if (tehsils != null && patwar != null && mohalla != null) {

                const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/getfamilyDetails", requestOptions);
                const result = await response.json(); // Assuming the response is JSON


                setFamilDetails(result);

                setVotername(result.electrolname)
            }
            else {
                alert(formdata);
            }
        } catch (error) {
            console.error(error);
            // Handle synchronous errors here if needed
        }

    };
    //   useEffect(() => {
    //     console.log(selectedDiv)
    //     const fetchData = async () => {

    //     try {
    //         const formdata = new FormData();
    //         formdata.append("tehsil", selectedTehsil);
    //         formdata.append("patwari", selectedPatwar);
    //         formdata.append("mohallal", selectedMohalla);

    //         const requestOptions = {
    //             method: "POST",
    //             body: formdata,
    //             redirect: "follow"
    //         };
    //         if(tehsils!=null && patwar!=null && mohalla!=null)
    //         {

    //         const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/getfamilyDetails", requestOptions);
    //         const result = await response.json(); // Assuming the response is JSON


    //         setFamilDetails(result);
    //         }
    //         else
    //         {
    //             alert(formdata);
    //         }
    //     } catch (error) {
    //         console.error(error);
    //         // Handle synchronous errors here if needed
    //     }
    // };

    // fetchData();


    //   },[selectedPatwar],[selectedMohalla],[selectedTehsil]);








    //   const handlemohallaChange = async (event) => {
    //     setSelectedMohalla(event.target.value);

    //     try {
    //         const formdata = new FormData();
    //         formdata.append("tehsil", selectedTehsil);
    //         formdata.append("patwari", selectedPatwar);
    //         formdata.append("mohallal", selectedMohalla);

    //         const requestOptions = {
    //             method: "POST",
    //             body: formdata,
    //             redirect: "follow"
    //         };
    //         if(tehsils!=null && patwar!=null && mohalla!=null)
    //         {

    //         const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/getfamilyDetails", requestOptions);
    //             const result = await response.json(); // Assuming the response is JSON


    //             setFamilDetails(result);
    //             }
    //             else
    //             {
    //                 alert(formdata);
    //             }
    //         } catch (error) {
    //             console.error(error);
    //             // Handle synchronous errors here if needed
    //         }
    //     };


    // //       useEffect(() => {

    // //         const fetchData = async () => {

    // //         try {
    // //             const formdata = new FormData();
    // //             formdata.append("tehsil", selectedTehsil);
    // //             formdata.append("patwari", selectedPatwar);
    // //             formdata.append("mohallal", selectedMohalla);

    // //             const requestOptions = {
    // //                 method: "POST",
    // //                 body: formdata,
    // //                 redirect: "follow"
    // //             };

    // // fetch("http://localhost:8085/getfamilyDetails?tehsil=HANDWARA - ہندوارا&patwari=ASHIPORA - آشپورہ&mohallal=AUNTGURU", requestOptions)
    //   .then((response) => response.text())
    //   .then((result) => console.log(result))
    //   .catch((error) => console.error(error));
    //             console.log(result);

    //         } catch (error) {
    //             console.error(error);
    //             // Handle synchronous errors here if needed
    //         }
    //     };

    //     fetchData();


    //       },[selectedPatwar],[selectedTehsil],[selectedMohalla]);








    const handleDropdownChange = async (event) => {

        const selectedValue = event.target.value;
        try {
            // Assuming fetchData is an asynchronous function or API call

            // Update state or perform other actions based on the result

            setSelectedDiv(selectedValue)
            console.log(selectedDiv);

        } catch (error) {
            console.error(error);
        }
        // Update state based on the selected value



    };





    //   useEffect(() => {
    //     console.log(selectedDiv)

    // fetchData();


    //   },[selectedTehsil, selectedMohalla]);





    useEffect(() => {
        console.log(selectedDiv)
        const fetchData = async () => {

            try {
                const formdata = new FormData();
                formdata.append("patwari", selectedPatwar);

                const requestOptions = {
                    method: "POST",
                    body: formdata,
                    redirect: "follow"
                };
                const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/getMohalla", requestOptions);
                const result = await response.json();
                setMohalla(result);
            } catch (error) {
                console.error(error);
                // Handle synchronous errors here if needed
            }
        };

        fetchData();


    }, [selectedPatwar]);





    useEffect(() => {
        console.log(selectedDiv)



        const fetchData = async () => {
            try {
                const formData = new FormData();
                formData.append("tehsil", selectedTehsil);

                const requestOptions = {
                    method: "POST",
                    body: formData,
                    redirect: "follow"
                };

                const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/getPatwar", requestOptions);
                const result = await response.json();

                setPatwar(result);
            } catch (error) {
                console.error(error);
            }
        };

        fetchData();

    }, [selectedTehsil]);





    useEffect(() => {
        console.log(selectedDiv)



        const fetchData = async () => {
            try {
                const formData = new FormData();
                formData.append("year", selectedDiv);

                const requestOptions = {
                    method: "POST",
                    body: formData,
                    redirect: "follow"
                };

                const response = await fetch("https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/tehsil", requestOptions);
                const result = await response.json();

                setTehsils(result);
            } catch (error) {
                console.error(error);
            }
        };

        fetchData();




    }, [selectedDiv]);











    // const [selectedDiv, setSelectedDiv] = useState('div1'); 
    const [language, setLanguage] = useState('urdu');
    const navigate = useNavigate();
    // console.log(language);
    const handleNext = (e) => {
        e.preventDefault();
        navigate(selectedDiv)
        //  navigate(selectedTehsil)
    }
    // Function to handle dropdown change
    //   const handleDropdownChange = (event) => {
    //     setSelectedDiv(event.target.value);
    //   };
    return (
        <div className="pt-4 sm:ml-64 h-screen">
            <div className="p-4 relative border-2 border-gray-200 rounded-lg">
                <div className="absolute right-0 top-0 rounded bg-gray-50 ">

                </div>

                <div className="pb-4 rounded bg-gray-50 ">
                    <p className="text-center font-medium">मुख्य निर्वाचन अधिकारी, जम्मू एवं कश्मीर</p>
                    <p className="text-2xl text-black">
                        Chief Electoral Officer J&K
                    </p>
                    <p className="text-lg reporttemplate_1951 mt-3">چیف الیکٹورل آفیسر، جموں و کشمیر</p>
                </div>

                {/* <div >
                    <label htmlFor="" className='text-lg'>Set language </label>
                    <select className='px-4 py-2 hover:bg-blue-900 rounded bg-blue-700 text-white' name="language" onChange={(e) => setLanguage(e.target.value)}>
                        <option value="urdu" className='hover:bg-red-700 text-transform: capitalize'  >English</option>
                        <option value="English" className='hover:bg-red-700 text-transform: capitalize' defaultValue="English">Urdu</option>
                    </select>
                </div> */}

                <div className="py-2 my-2 flex flex-col md:flex-row gap-3 md:gap-0 justify-between rounded bg-gradient-to-r from-[#354DD8] via-[#1D309C] to-[#374CC8] px-6">
                    <p className="text-xl text-white">Name- <span>Aijaj Hussain</span> </p>
                    <p className="text-xl text-white">Registration ID- <span>aijaj.hussain12@gmail.com</span> </p>
                </div>
                <div className="sm:w-full flex flex-col justify-center bg-form-blue rounded-lg md:rounded-none">

                    <div className="w-full max-w-lg mx-auto mb-2">
                        <div className="flex justify-center px-3 text-left">
                            <p className="text-xl font-bold text-gray-600 w-1/2 flex items-center">{
                                language === 'English'
                                    ?
                                    <span className='reporttemplate_1951'> ووٹر کا نام </span>
                                    :
                                    <span> Select Year </span>
                            }</p>
                            {/* <div>
                                <Dropdown onChange={handleDropdownChange} />
                                    <NextComponent selectedValue={selectedValue} />
                                </div> */}
                            <select value={selectedDiv} onChange={handleDropdownChange} className="form-select px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" aria-label="Default select example">
                                <option selected>Select Year</option>
                                <option value="1951">1951</option>
                                <option value="1957">1957</option>
                                <option value="1971">1971</option>
                                <option value="2008">2008</option>
                            </select>


                        </div>
                    </div>
                    {/* year 1951  */}
                    <div style={{ display: selectedDiv === '1951' ? 'grid' : 'none' }} className="md:grid-cols-2 grid pb-10 lg:px-28 ">
                        {/* <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'>ضلع</span>
                                        :
                                        <span> District </span>
                                }</p>
handleTehsilChange
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-optionnone" />
                            </div>
                        </div> */}

                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">
                                    <span>Tehsil /<span className='reporttemplate_1951'>تحصیل</span></span>
                                </p>
                                <select value={selectedTehsil} onChange={handletehsil}

                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5">
                                    <option value="" disabled>
                                        Select Tehsil

                                    </option>
                                    {tehsils.map((tehsil, index) => (
                                        <option key={index} value={tehsil.tehsil}>
                                            {tehsil.tehsil}
                                        </option>
                                    ))}
                                </select>

                            </div>
                        </div>
                        {/* <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flमुख्य निर्वाचन अधिकारी, जम्मू एवं कश्मीर

ex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'>کانسٹی ٹیونسی</span>
                                        :
                                        <span>Constitunicy</span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div> */}
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'> حلقہ</span>
                                        :
                                        <span>Halqa Patwar /<span className='reporttemplate_1951'> حلقہ پٹوار</span></span>
                                }</p>
                                <select id="selectedpatwar" value={selectedPatwar}
                                    onChange={handlePatwarChange}
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5">
                                    <option value="" disabled>
                                        Select patwari
                                    </option>
                                    {patwar.map((patwar, index) => (
                                        <option key={index} value={patwar.patwari}>
                                            {patwar.patwari}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'>موضع /محلہ</span>
                                        :
                                        <span>Mohalla/Mozza /<span className='reporttemplate_1951'>موضع /محلہ</span></span>
                                }</p>


                                <select id="selectedMohalla" value={selectedMohalla}
                                    onChange={(event) => handlemohallaChange(event.target.value)}
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5">
                                    <option value="" disabled>
                                        Select Mohalla
                                    </option>
                                    {mohalla.map((mohalla, index) => (
                                        <option key={index} value={mohalla.wardmoholla}>
                                            {mohalla.wardmoholla}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'> نمبر خانہ</span>
                                        :
                                        <span>Voter Name /<span className='reporttemplate_1951'>ووٹر کا نام</span></span>
                                }</p>

                                <DropdownWithFilter />
                                <select id="selectedvoter" value={selectedvoter}
                                    onChange={(event) => handlevoternameChange(event.target.value)}
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5">
                                    <option value="" disabled>
                                        Select voter name
                                    </option>
                                    {familDetails.map((familDetails, index) => (
                                        <option key={index} value={familDetails.familyID}>
                                            {familDetails.electrolname}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'>ووٹر کا نام</span>
                                        :
                                        <span>House No. /<span className='reporttemplate_1951'> نمبر خانہ</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'>باپ/خاوند/ماں کا نام</span>
                                        :
                                        <span>Father/Husband/Mother Name / <br></br> <span className='reporttemplate_1951'>باپ/خاوند/ماں کا نام</span></span>
                                }</p>
                                <select id="selectedSinorParent" value={selectedSinorParent}
                                    onChange={(event) => handleparentname(event.target.value)}
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 items-center focus:ring-blue-500 focus:border-blue-500 block p-2.5">
                                    <option value="" disabled>
                                        Select voter name
                                    </option>
                                    {familDetails.map((familDetails, index) => (
                                        <option key={index} value={`${familDetails.familyID},${familDetails.relationship}`}>
                                            {familDetails.relationship}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                    </div>
                    {/* <!-- table section start  --> */}
                    <div style={{ display: selectedDiv === '1951' ? 'grid' : 'none' }} className="relative overflow-x-auto shadow-md sm:rounded-lg mt-4">
                        <div><p className="text-xl text-black mb-2">Year-<span>1951</span> </p></div>
                        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                            <thead className="text-xs text-gray-700 uppercase dark:text-gray-400">
                                <tr className="bg-gray-200 text-center">
                                    <th scope="col" className="px-3 py-3 ">
                                        Voter Sr.No
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Moholla/Setion
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        House No.
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Voter Name
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Father/Husband Name
                                    </th>
                                    <th scope="col" className="px-4 py-3 ">
                                        Age
                                    </th>
                                    <th scope="col" className="px-4 py-3 ">
                                        Religion
                                    </th>

                                    <th scope="col" className="px-6 py-3">
                                        Select
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {Array.isArray(familDetails) && familDetails.map((item, index) => (
                                    <tr key={index} className="border-b border-gray-200 dark:border-gray-700 text-center">
                                        <th scope="row" className="px-3 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50">
                                            {item.srno || index + 1}
                                        </th>
                                        <td className="px-4 py-4 text-gray-700">{item.wardmoholla || 'N/A'}</td>
                                        <td className="px-6 py-4 bg-gray-50 text-gray-700">{item.houseno || 'N/A'}</td>
                                        <td className="px-6 py-4 bg-gray-50 text-gray-700">{item.electrolname || 'N/A'}</td>
                                        <td className="px-4 py-4 text-gray-700">{item.relationship || 'N/A'}</td>

                                        <td className="px-6 py-4 text-gray-700">{item.age || 'N/A'}</td>
                                        <td className="px-6 py-4 bg-gray-50 text-gray-700">{item.religion || 'N/A'}</td>
                                        <td className="bg-gray-50 text-gray-700">
                                            <div className="">
                                                <label className="text-white">
                                                    <input
                                                        className="dark:border-white-400/20 dark:scale-50 transition-all duration-500 ease-in-out dark:hover:scale-75 dark:checked:scale-75 w-10 h-10"
                                                        type="checkbox"
                                                    />
                                                </label>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* year 1957  */}
                    <div style={{ display: selectedDiv === '1957' ? 'grid' : 'none' }} className="md:grid-cols-2 grid pb-10 lg:px-28 ">
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'>ضلع</span>
                                        :
                                        <span> District  /<span className='reporttemplate_1951'>ضلع</span></span>
                                }</p>

                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'>تحصیل</span>
                                        :
                                        <span> Tehsil /<span className='reporttemplate_1951'>تحصیل</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none items-center" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'>کانسٹی ٹیونسی</span>
                                        :
                                        <span>Constituency / <span className='reporttemplate_1951'>کانسٹی ٹیونسی</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'>حلقہ پٹوار</span>
                                        :
                                        <span>Halqa Patwar /<span className='reporttemplate_1951'>حلقہ پٹوار</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none items-center" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'>موضع /محلہ</span>
                                        :
                                        <span>Mohalla/Mozza /<span className='reporttemplate_1951'>موضع /محلہ</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none items-center" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'> نمبر خانہ</span>
                                        :
                                        <span>House No. /<span className='reporttemplate_1951'> نمبر خانہ</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'> ووٹر کا نام</span>
                                        :
                                        <span>Voter Name / <span className='reporttemplate_1951'> ووٹر کا نام</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'> باپ/خاوند/ماں کا نام</span>
                                        :
                                        <span>Father/Husband/Mother Name /<br></br><span className='reporttemplate_1951'> باپ/خاوند/ماں کا نام</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                    </div>
                    {/* <!-- table section start  --> */}
                    <div style={{ display: selectedDiv === '1957' ? 'grid' : 'none' }} className="relative overflow-x-auto shadow-md sm:rounded-lg mt-4">
                        <div><p className="text-xl text-black mb-2">Year-<span>1957</span> </p></div>
                        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                            <thead className="text-xs text-gray-700 uppercase dark:text-gray-400">
                                <tr className="bg-gray-200 text-center">
                                    <th scope="col" className="px-3 py-3 ">
                                        Voter Sr.No
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        House No.
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Voter Name
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Father / Husband/ Mother Name
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Gender
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Age
                                    </th>
                                    <th scope="col" className="px-4 py-3 ">
                                        Remarks
                                    </th>

                                    <th scope="col" className="px-6 py-3">
                                        Select
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-gray-200 dark:border-gray-700 text-center">
                                    <th scope="row" className="px-3 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50  ">
                                        1
                                    </th>
                                    <td className="px-4 py-4 text-gray-700">
                                        1
                                    </td>
                                    <td className="px-6 py-4 bg-gray-50 text-gray-700 ">
                                        Khaliq Mochi
                                    </td>
                                    <td className="px-4 py-4 text-gray-700">
                                        Khazir Mochi
                                    </td>
                                    <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                        Male
                                    </td>
                                    <td className="px-6 py-4 text-gray-700">
                                        51
                                    </td>

                                    <td className="px-6 py-4 text-gray-700">
                                        50/221
                                    </td>
                                    <td className="bg-gray-50 text-gray-700">
                                        <div className="">
                                            <label className="text-white">
                                                <input className="dark:border-white-400/20 dark:scale-50 transition-all duration-500 ease-in-out dark:hover:scale-75 dark:checked:scale-75 w-10 h-10" type="checkbox" />
                                            </label>
                                        </div>

                                    </td>
                                </tr>
                                <tr className="border-b border-gray-200 dark:border-gray-700 text-center">
                                    <th scope="row" className="px-3 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50  ">
                                        2
                                    </th>
                                    <td className="px-4 py-4 text-gray-700">
                                        1
                                    </td>
                                    <td className="px-6 py-4 bg-gray-50 text-gray-700 ">
                                        Khaliq Mochi
                                    </td>
                                    <td className="px-4 py-4 text-gray-700">
                                        Khazir Mochi
                                    </td>
                                    <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                        Male
                                    </td>
                                    <td className="px-6 py-4 text-gray-700">
                                        51
                                    </td>

                                    <td className="px-6 py-4 text-gray-700">
                                        50/221
                                    </td>
                                    <td className="bg-gray-50 text-gray-700">
                                        <div className="">
                                            <label className="text-white">
                                                <input className="dark:border-white-400/20 dark:scale-50 transition-all duration-500 ease-in-out dark:hover:scale-75 dark:checked:scale-75 w-10 h-10" type="checkbox" />
                                            </label>
                                        </div>

                                    </td>
                                </tr>
                                <tr className="border-b border-gray-200 dark:border-gray-700 text-center">
                                    <th scope="row" className="px-3 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50  ">
                                        3
                                    </th>
                                    <td className="px-4 py-4 text-gray-700">
                                        1
                                    </td>
                                    <td className="px-6 py-4 bg-gray-50 text-gray-700 ">
                                        Khaliq Mochi
                                    </td>
                                    <td className="px-4 py-4 text-gray-700">
                                        Khazir Mochi
                                    </td>
                                    <td className="px-6 py-4 bg-gray-50 text-gray-700">
                                        Male
                                    </td>
                                    <td className="px-6 py-4 text-gray-700">
                                        51
                                    </td>

                                    <td className="px-6 py-4 text-gray-700">
                                        50/221
                                    </td>
                                    <td className="bg-gray-50 text-gray-700">
                                        <div className="">
                                            <label className="text-white">
                                                <input className="dark:border-white-400/20 dark:scale-50 transition-all duration-500 ease-in-out dark:hover:scale-75 dark:checked:scale-75 w-10 h-10" type="checkbox" />
                                            </label>
                                        </div>

                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* year 1971  */}
                    <div style={{ display: selectedDiv === '1971' ? 'grid' : 'none' }} className="md:grid-cols-2 grid pb-10 lg:px-28 ">
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'>ضلع</span>
                                        :
                                        <span> District /<span className='reporttemplate_1951'>ضلع</span></span>
                                }</p>

                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>

                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'>حلقہ انتخاب</span>
                                        :
                                        <span>Assembly Constituency /<span className='reporttemplate_1951'>حلقہ انتخاب</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'>تحصیل</span>
                                        :
                                        <span> Tehsil /<span className='reporttemplate_1951'>تحصیل</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none items-center" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'>پٹوار حلقہ</span>
                                        :
                                        <span>Halqa Patwar /<span className='reporttemplate_1951'>پٹوار حلقہ</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none items-center" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'>موضع / وارڈ نمبر</span>
                                        :
                                        <span>Mohalla/Ward No /<span className='reporttemplate_1951'>موضع / وارڈ نمبر</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'> نمبر خانہ</span>
                                        :
                                        <span>House No. /<span className='reporttemplate_1951'> نمبر خانہ</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'>ووٹر کا نام</span>
                                        :
                                        <span>Voter Name /<span className='reporttemplate_1951'>ووٹر کا نام</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'> باپ/خاوند/ماں کا نام</span>
                                        :
                                        <span>Father/Husband/Mother Name /<br></br> <span className='reporttemplate_1951'> باپ/خاوند/ماں کا نام</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                    </div>
                    {/* year 2008  */}
                    <div style={{ display: selectedDiv === '2008' ? 'grid' : 'none' }} className="md:grid-cols-2 grid pb-10 lg:px-28 ">
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'>ضلع</span>
                                        :
                                        <span> District /<span className='reporttemplate_1951'>ضلع</span></span>
                                }</p>

                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'>حلقہ انتخاب</span>
                                        :
                                        <span>Assembly Constituency /<span className='reporttemplate_1951'>حلقہ انتخاب</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'>تحصیل</span>
                                        :
                                        <span>Tehsil /<span className='reporttemplate_1951'>تحصیل</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none items-center" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'>پٹوار حلقہ</span>
                                        :
                                        <span>Halqa Patwar /<span className='reporttemplate_1951'>پٹوار حلقہ</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none items-center" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'>موضع / وارڈ نمبر</span>
                                        :
                                        <span>Mohalla/Ward No /<span className='reporttemplate_1951'>موضع / وارڈ نمبر</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'> نمبر خانہ</span>
                                        :
                                        <span>House No. /<span className='reporttemplate_1951'> نمبر خانہ</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'> ووٹر کا نام</span>
                                        :
                                        <span>Voter Name /<span className='reporttemplate_1951'>ووٹر کا نام</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                        <div className="w-full max-w-md mx-auto mb-2">
                            <div className="flex flex-col justify-center px-3 text-left">
                                <p className="text-xl font-bold text-gray-600">{
                                    language === 'English'
                                        ?
                                        <span className='reporttemplate_1951'> باپ/خاوند/ماں کا نام</span>
                                        :
                                        <span>Father/Husband/Mother Name /<br></br><span className='reporttemplate_1951'> باپ/خاوند/ماں کا نام</span></span>
                                }</p>
                                <input placeholder="Enter here"
                                    className="px-8 w-full border-2 rounded py-2 text-gray-700 border-gray-300 focus:outline-none" />
                            </div>
                        </div>
                    </div>




                    <div className="w-full max-w-md mb-2 mx-auto justify-center flex flex-col lg:flex-row px-3 mt-4">
                        <button
                            onClick={
                                // ()=> navigate('pay')
                                handleNext
                            }
                            className="relative border hover:border-sky-600 duration-500 group cursor-pointer text-sky-50  overflow-hidden h-10 w-48 rounded-md bg-orange-200 p-2 flex justify-center items-center font-extrabold">
                            <div
                                className="absolute z-10 w-36 h-32 rounded-full group-hover:scale-150 transition-all  duration-500 ease-in-out bg-orange-300">
                            </div>
                            <div
                                className="absolute z-10 w-28 h-24 rounded-full group-hover:scale-150 transition-all  duration-500 ease-in-out bg-orange-500">
                            </div>
                            <div
                                className="absolute z-10 w-16 h-16 rounded-full group-hover:scale-150 transition-all  duration-500 ease-in-out bg-orange-700">
                            </div>
                            <Link className="z-10">Next</Link>
                            {/* <Link to='get-voter-id-pay'>Next</Link> */}
                            {/* <span>Next</span> */}
                        </button>
                    </div>
                </div>
            </div>
            {/* <footer className="h-6 w-full bg-dark-blue blue sticky top-full">
           <p className="text-center h-full items-center justify-center text-white flex">Copyright 2023. All rights reserved.</p>
       </footer> */}
            {/* <Outlet /> */}
            <Footer />




            {/* <div>

      <select value={selectedDiv} onChange={handleDropdownChange}>
        <option value="div1">Div 1</option>
        <option value="div2">Div 2</option>
        <option value="div3">Div 3</option>
      </select>


      <div style={{ display: selectedDiv === 'div1' ? 'block' : 'none' }}>
        This is div 1
      </div>
      <div style={{ display: selectedDiv === 'div2' ? 'block' : 'none' }}>
        This is div 2
      </div>
      <div style={{ display: selectedDiv === 'div3' ? 'block' : 'none' }}>
        This is div 3
      </div>
    </div> */}
        </div>
    )
}

export default GetVoter