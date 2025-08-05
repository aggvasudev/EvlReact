import {Link, Outlet, useNavigate, useHistory } from "react-router-dom"
// import { useHistory } from "react-router-dom";
import Footer from "../components/Footer"
import Logo from "../components/Logo";


function GetVoterPay1951() {
    async function getData(){
        let x = await fetch('https://jsonplaceholder.typicode.com/todos/1')
        let data = await x.json()
        console.log(data.userId)
        return data;
        // .then(response => response.json())
        // .then(json => console.log(json))
    
    }
    getData()
    // async function main(){
    //     let data = await getData()
    //     // console.log(data)
    
    // }
    
    // main()

    const navigate = useNavigate();
    const handleNavigate = (e) => {
        e.preventDefault();
        navigate("Report_choose");
    }
    const handleNext = (e) => {
        e.preventDefault();
        navigate('/evl/get-voter-id')
    }
    return (
        <div >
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

             <div className="py-2 my-2 flex flex-col md:flex-row gap-3 md:gap-0 justify-between rounded bg-gradient-to-r from-[#354DD8] via-[#1D309C] to-[#374CC8] px-6">
                <p className="text-xl text-white">Name- <span>Aijaj Hussain</span> </p>
                <p className="text-xl text-white">Registration ID- <span>aijaj.hussain12@gmail.com</span> </p>
             </div>



            {/* <!-- table section start  --> */}
             <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-4">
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
                       <tr className="border-b border-gray-200 dark:border-gray-700 text-center">
                           <th scope="row" className="px-3 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50  ">
                               1
                           </th>
                           <td className="px-4 py-4 text-gray-700">
                           Churath
                           </td>
                           <td className="px-6 py-4 bg-gray-50 text-gray-700 ">
                               1
                           </td>
                           <td className="px-4 py-4 text-gray-700">
                           Jamal Sheer Gojri
                           </td>
                           <td className="px-6 py-4 bg-gray-50 text-gray-700">
                           Amud Sheer Gojri
                           </td>
                           <td className="px-6 py-4 text-gray-700">
                               75
                           </td>
                           <td className="px-6 py-4 bg-gray-50 text-gray-700">
                              Muslim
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
                           Churath
                           </td>
                           <td className="px-6 py-4 bg-gray-50 text-gray-700 ">
                               1
                           </td>
                           <td className="px-4 py-4 text-gray-700">
                           Jamal Sheer Gojri
                           </td>
                           <td className="px-6 py-4 bg-gray-50 text-gray-700">
                           Amud Sheer Gojri
                           </td>
                           <td className="px-6 py-4 text-gray-700">
                               75
                           </td>
                           <td className="px-6 py-4 bg-gray-50 text-gray-700">
                              Muslim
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
                           Churath
                           </td>
                           <td className="px-6 py-4 bg-gray-50 text-gray-700 ">
                               1
                           </td>
                           <td className="px-4 py-4 text-gray-700">
                           Jamal Sheer Gojri
                           </td>
                           <td className="px-6 py-4 bg-gray-50 text-gray-700">
                           Amud Sheer Gojri
                           </td>
                           <td className="px-6 py-4 text-gray-700">
                               75
                           </td>
                           <td className="px-6 py-4 bg-gray-50 text-gray-700">
                              Muslim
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
            


           <div className="justify-center mx-38 my-5">
                            <label className="flex items-center text-white justify-center">
                                <input className="mr-4 dark:border-white-400/20 dark:scale-100 transition-all duration-500 ease-in-out dark:hover:scale-110 dark:checked:scale-100 w-5 h-5" type="checkbox" />
                                <p className="text-black font-medium">I acknowledge that the above voter List information is correct and  for my personal use. </p>
                            </label>
                        </div>
                    <div className="w-full max-w-md mb-2 mx-auto justify-center flex flex-col lg:flex-row px-3 mt-4 gap-4">
                        <button
                            onClick={
                                // ()=> navigate('pay')
                                handleNext
                            }
                            className="relative border hover:border-sky-600 duration-500 group cursor-pointer text-sky-50  overflow-hidden h-10 w-32 rounded-md bg-dark-blue p-2 flex justify-center items-center font-extrabold">
                            <div
                                className="absolute z-10 w-32 h-32 rounded-full group-hover:scale-150 transition-all  duration-500 ease-in-out bg-dark-blue">
                            </div>
                            <div
                                className="absolute z-10 w-24 h-24 rounded-full group-hover:scale-150 transition-all  duration-500 ease-in-out bg-blue-600">
                            </div>
                            <div
                                className="absolute z-10 w-16 h-16 rounded-full group-hover:scale-150 transition-all  duration-500 ease-in-out bg-blue-400">
                            </div>
                            <Link  className="z-10">Back</Link>
                        </button>
                            
                        <button
                        onClick={handleNavigate}
                            className="relative border hover:border-sky-600 duration-500 group cursor-pointer text-sky-50  overflow-hidden h-10 w-32 rounded-md bg-green-800 p-2 flex justify-center items-center font-extrabold">
                            <div
                                className="absolute z-10 w-32 h-32 rounded-full group-hover:scale-150 transition-all  duration-500 ease-in-out bg-green-700">
                            </div>
                            <div
                                className="absolute z-10 w-24 h-24 rounded-full group-hover:scale-150 transition-all  duration-500 ease-in-out bg-green-600">
                            </div>
                            <div
                                className="absolute z-10 w-16 h-16 rounded-full group-hover:scale-150 transition-all  duration-500 ease-in-out bg-green-500">
                            </div>
                            <p className="z-10">Pay Now</p>
                        </button>
                    </div>
                    {/* <p>Selected Value: {selectedValue}</p> */}
        </div>
            <Footer />
     </div>
            {/* <footer className="h-6 w-full bg-dark-blue blue sticky top-full">
           <p className="text-center h-full items-center justify-center text-white flex">Copyright 2023. All rights reserved.</p>
       </footer> */}
        </div>
    )
}
export default GetVoterPay1951