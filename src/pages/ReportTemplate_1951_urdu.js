import React, { useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import Logo from '../components/Logo';
import Barcode from '../assets/barcode.png';
import Sample_list from '../assets/sample list.jpg';

const ReportTemplate_1951_urdu = () => {
	
	return (
		<>
			  <section className="top_sec">

</section>

{/* <!-- logo and barcode --> */}
<section>
  <div className="flex justify-between mb-2">
	  <Logo />
	 <div>
	  <p className=" reporttemplate_1951 text-center font-semibold my-3 w-96 leading-4 uppercase">نقل فہرست رائے دہندگان  مجلس آئین ساز جموں و کشمیر 
</p>
		  <p className="text-center mb-0 font-bold">FINAL electoral roll (1951)</p>
	 </div>
	 <div className="header_print flex-col flex outline outline-offset-2">    
		 <img className="w-20" src={Barcode} alt="" srcset="" />
		 <label className="text-center bg-white bold" for="">FG5456RD</label>
	 </div>
  </div>
</section>



{/* <!-- top fields --> */}
<section className="reporttemplate_1951 mt-5">
  {/* <div className="section_headings w-fit">
	  <h5 className="text-white text-lg font-semi bold m-0 px-1 w-max bg-hov-orange rounded-md reporttemplate_1951">Details Of Applicant</h5>
  </div> */}
  <div className="grid grid-cols-2 ">
  {/* PATWAR HALQA  */}
	  <div className="fields_print flex text-right justify-end">
		  <label for="">-----</label>
		  <span className="me-2">&#58;</span>
		  <p className="font-bold text-right w-20">حلقہ پٹوار</p>
	  </div>
{/* tehsil  */}
	  <div className="fields_print flex text-right justify-end">
		  <label for="">------</label>
		  <span className="me-2">&#58;</span>
		  <p className="font-bold text-right w-20">تحصیل</p>
	  </div>

	 </div>

	 {/* moazaat (VILLAGE) */}
	  <div className="fields_print flex text-right justify-end">
		  <label for="">-------</label>
		  <span className="me-2">&#58;</span>
		  <p className="font-bold text-right w-20">موا ضعات</p>		  
	  </div>
	  
	
</section>

{/* <!-- table section  --> */}


<div className="reporttemplate_1951 shadow-md sm:rounded-lg mt-3">
  <table className="w-full text-sm text-left rtl:text-right text-black dark:text-gray-400">
	  <thead className="text-sm text-white uppercase bg-dark-blue">
		  
		  <tr className='text-right'>
		  {/* religion  */}
			  <th scope="col" className="px-2 py-1">مذہب</th>
			  {/* age  */}
			  <th scope="col" className="px-2 py-1">عمر</th>
			  {/* fathe/husband name  */}
			  <th scope="col" className="px-2 py-1">باپ یا خاوند کا نام</th>
			  {/* voter name  */}
			  <th scope="col" className="px-2 py-1">نام رائےدھندھ</th>
			  {/* house number  */}
			  <th scope="col" className="px-2 py-1">نمبر خانہ</th>
			  {/* mohalla/ moza  */}
			  <th scope="col" className="px-2 py-1">نام موضع یا محلہ</th>
			  {/* sr. no  */}
			  <th scope="col" className="px-2 py-1">نمبر شمار</th>
		  </tr>
	  </thead>
	  <tbody>
		  <tr className="even:bg-gray-50 border-b text-black text-right">
			  <td className="px-2 py-1">مسلم</td>
			  <td className="px-2 py-1">۷۵</td>
			  <td className="px-2 py-1">امود شیر گوجری</td>
			  <td className="px-2 py-1">جمال شیر گوجری</td>
			  <td className="px-2 py-1">۱</td>
			  <td className="px-2 py-1">چوراتھ</td>
			  <th scope="row">۱</th>
		  </tr>
		  <tr className="even:bg-gray-50 border-b text-black text-right">
			  <td className="px-2 py-1">مسلم</td>
			  <td className="px-2 py-1">۷۵</td>
			  <td className="px-2 py-1">امود شیر گوجری</td>
			  <td className="px-2 py-1">جمال شیر گوجری</td>
			  <td className="px-2 py-1">۱</td>
			  <td className="px-2 py-1">چوراتھ</td>
			  <th scope="row">۲</th>
		  </tr>
		  <tr className="even:bg-gray-50 border-b text-black text-right">
			  <td className="px-2 py-1">مسلم</td>
			  <td className="px-2 py-1">۷۵</td>
			  <td className="px-2 py-1">امود شیر گوجری</td>
			  <td className="px-2 py-1">جمال شیر گوجری</td>
			  <td className="px-2 py-1">۱</td>
			  <td className="px-2 py-1">چوراتھ</td>
			  <th scope="row">۳</th>
		  </tr>
		  <tr className="even:bg-gray-50 border-b text-black text-right">
			  <td className="px-2 py-1">مسلم</td>
			  <td className="px-2 py-1">۷۵</td>
			  <td className="px-2 py-1">امود شیر گوجری</td>
			  <td className="px-2 py-1">جمال شیر گوجری</td>
			  <td className="px-2 py-1">۱</td>
			  <td className="px-2 py-1">چوراتھ</td>
			  <th scope="row">۴</th>
		  </tr>
		  <tr className="even:bg-gray-50 border-b text-black text-right">
			  <td className="px-2 py-1">مسلم</td>
			  <td className="px-2 py-1">۷۵</td>
			  <td className="px-2 py-1">امود شیر گوجری</td>
			  <td className="px-2 py-1">جمال شیر گوجری</td>
			  <td className="px-2 py-1">۱</td>
			  <td className="px-2 py-1">چوراتھ</td>
			  <th scope="row">۵</th>
		  </tr>
		  <tr className="even:bg-gray-50 border-b text-black text-right">
			  <td className="px-2 py-1">مسلم</td>
			  <td className="px-2 py-1">۷۵</td>
			  <td className="px-2 py-1">امود شیر گوجری</td>
			  <td className="px-2 py-1">جمال شیر گوجری</td>
			  <td className="px-2 py-1">۱</td>
			  <td className="px-2 py-1">چوراتھ</td>
			  <th scope="row">۶</th>
		  </tr>
		  <tr className="even:bg-gray-50 border-b text-black text-right">
			  <td className="px-2 py-1">مسلم</td>
			  <td className="px-2 py-1">۷۵</td>
			  <td className="px-2 py-1">امود شیر گوجری</td>
			  <td className="px-2 py-1">جمال شیر گوجری</td>
			  <td className="px-2 py-1">۱</td>
			  <td className="px-2 py-1">چوراتھ</td>
			  <th scope="row">۷</th>
		  </tr>
		  <tr className="even:bg-gray-50 border-b text-black text-right">
			  <td className="px-2 py-1">مسلم</td>
			  <td className="px-2 py-1">۷۵</td>
			  <td className="px-2 py-1">امود شیر گوجری</td>
			  <td className="px-2 py-1">جمال شیر گوجری</td>
			  <td className="px-2 py-1">۱</td>
			  <td className="px-2 py-1">چوراتھ</td>
			  <th scope="row">۸</th>
		  </tr>
		  


		  
		 
	  </tbody>
  </table>
</div>

{/* below table fields  */}
<div className="grid grid-cols-2 reporttemplate_1951">
	{/* name of applicant */}
	<div className="fields_print flex text-right justify-end my-2">
		<label for="">-----</label>
		<span className="me-2">&#58;</span>
		<p className="font-bold text-right w-28">نام سائیل</p>
	</div>
	{/* Dispatch Number */}
	<div className="fields_print flex text-right justify-end my-2">
		<label for="">-----</label>
		<span className="me-2">&#58;</span>
		<p className="font-bold text-right w-32">ڈسپیشچ نمبر</p>
	</div>
	{/* date of issue */}
	<div className="fields_print flex text-right justify-end my-2">
		<label for="">-----</label>
		<span className="me-2">&#58;</span>
		<p className="font-bold text-right w-28">تاریخ تقسیم نقل</p>
	</div>
	{/* date of application */}
	<div className="fields_print flex text-right justify-end my-2">
		<label for="">------</label>
		<span className="me-2">&#58;</span>
		<p className="font-bold text-right w-32">تاریخ تیاری نقل</p>
	</div>
	{/* transaction number */}
	<div className="fields_print flex text-right justify-end my-2">
		<label for="">-----</label>
		<span className="me-2">&#58;</span>
		<p className="font-bold text-right w-28">ٹرانسزکشن نمبر</p>
	</div>
	{/* fees detail */}
	<div className="fields_print flex text-right justify-end my-2">
		<label for="">-----</label>
		<span className="me-2">&#58;</span>
		<p className="font-bold text-right w-32">اجرت</p>
	</div>

</div>

		{/* purpose of extract  */}
	  <div className="reporttemplate_1951 fields_print flex text-right justify-end my-2">
		  <label for="">-------</label>
		  <span className="me-2">&#58;</span>
		  <p className="font-bold text-right w-32">نقل کس واسطے درکار ہے </p>		  
	  </div>

	  {/* Election commissioner of Jammu and Kashmir government */}
	  <div className="reporttemplate_1951 fields_print flex justify-center mt-5">
		  <p className="font-bold">الیکشن کمیشنر ریاست جموں و کشمیر گورنمنٹ</p>		  
	  </div>


<section>
<div className="text-left mb-2">
		<h5 className="reporttemplate_1951 text-white text-lg font-semi bold m-0 px-1 w-max mt-2 bg-hov-orange rounded-md ">اوریجنل     ڈاکومنٹ
		</h5>
	</div>
<img className='w-1/2 my-2' src={Sample_list} alt="" srcset="" />

</section>
{/* <!-- bottom fields --> */}
<section className="" id="your-content-div-id">
{/* terms and condition  */}
	<div className="text-left mb-2">
		<h5 className="text-white text-lg font-semi bold m-0 px-1 w-max bg-hov-orange rounded-md reporttemplate_1951 ">شرائط  و ضوابط		</h5>
	</div>
	<div>
		<p className="m-0 text-left ps-4 bg-red-200 py-2 border-l-8 border-red-700 text-xs"><span> 1. This document is legally binding and authentic. <br /> 2. This is a digitally issued document, no physical signature is required.</span></p>
	</div>
</section>
<section>
	<img className="w-1/2" src="sample list.jpg" alt="" srcset="" />
</section>
<div className="flex justify-center gap-4 my-4">
				<button className="button btn_print cursor-pointer group relative flex gap-1.5 px-8 py-2 bg-black bg-opacity-80 text-[#f1f1f1] rounded-xl hover:bg-opacity-70 transition font-semibold shadow-md" onClick={() => window.print()}>PRINT</button>
				<button className="button btn_print cursor-pointer group relative flex gap-1.5 px-8 py-2 bg-black bg-opacity-80 text-[#f1f1f1] rounded-xl hover:bg-opacity-70 transition font-semibold shadow-md" onClick={() => window.print()}>DOWNLOAD</button>
			</div>
		</>
	);
};

export default ReportTemplate_1951_urdu;