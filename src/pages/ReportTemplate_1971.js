import React, { useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import Logo from '../components/Logo';
import Barcode from '../assets/barcode.png';
import Sample_list from '../assets/sample list.jpg';

const ReportTemplate_1971 = () => {
	
	return (
		<>
			<section className="top_sec">
		
			</section>
		
			{/*
			<!-- logo and barcode --> */}
			<section>
				<div className="flex justify-between mb-2">
					<Logo />
					<div>
						<p className=" text-center font-semibold my-3 leading-5 uppercase">electoral roll of Jammu and Kashmir for <br />Legislative assembly Parliament (LOK SABHA) Year 1971
						</p>
						{/* <p className="text-center mb-0 font-bold">Legislative assembly electoral roll (1971)</p> */}
					</div>
					<div className="header_print flex-col flex outline outline-offset-2 h-fit">
						<img className="w-14" src={Barcode} alt="" srcset="" />
						<label className="text-xs text-center bg-white bold" for="">FG5456RD</label>
					</div>
				</div>
			</section>
		
			{/*
			<!-- top fields --> */}
		
			<section className=" mt-5">
				{/* <div className="section_headings w-fit">
					<h5 className="text-white text-lg font-semi bold m-0 px-1 w-max bg-hov-orange rounded-md ">Details Of
						Applicant</h5>
				</div> */}
		
				<div className="grid grid-cols-2 ">
					{/* Patwar halqa/ward No */}
					<div className="fields_print flex text-left justify-start">
						<p className="font-semibold text-left w-36">Patwar halqa/ward No</p>
						<span className="me-2">&#58;</span>
						<label for="">------</label>
					</div>
					{/* District */}
					<div className="fields_print flex text-left justify-end">
						<p className="font-semibold text-left w-16">District</p>
						<span className="me-2">&#58;</span>
						<label className='w-24' for="">-----</label>
					</div>
					{/* Moazaat */}
					<div className="fields_print flex text-left justify-start">
						<p className="font-semibold text-left w-36">Moazaat</p>
						<span className="me-2">&#58;</span>
						<label for="">------</label>
					</div>
					{/* tehsil */}
					<div className="fields_print flex text-left justify-end">
						<p className="font-semibold text-left w-16 ">Tehsil</p>
						<span className="me-2">&#58;</span>
						<label className='w-24' for="">------</label>
					</div>
		
				</div>
		
				<section className='my-3'>
					<div className="flex justify-center gap-x-32 ">
						{/* election constituency */}
						<div className="fields_print flex text-left justify-end">
							<p className="font-semibold text-left w-34">Election constituency</p>
							<span className="me-2">&#58;</span>
							<label for="">------</label>
						</div>
						{/* Assembly part number */}
						<div className="fields_print flex text-left justify-end">
							<p className="font-semibold text-left w-28">Assembly part No.</p>
							<span className="me-2">&#58;</span>
							<label for="">-----</label>
						</div>
					</div>
		
					<div className='flex justify-center'>
						<hr className='w-1/2 ' />
					</div>
		
					<div className="flex justify-center gap-x-32 ">
						{/* election constituency */}
						<div className="fields_print flex text-left justify-end">
							<p className="font-semibold text-left w-34">Election constituency</p>
							<span className="me-2">&#58;</span>
							<label for="">------</label>
						</div>
						{/* Assembly part number */}
						<div className="fields_print flex text-left justify-end">
							<p className="font-semibold text-left w-28">Assembly part No.</p>
							<span className="me-2">&#58;</span>
							<label for="">-----</label>
						</div>
		
					</div>
				</section>
		
			</section>
			<div className="flex justify-center mb-2">
				<p className="text-sm text-center font-semibold leading-4 w-2/3 uppercase">electoral roll of Jammu and	Kashmir <br /> for
					Legislative assembly Parliament (LOK SABHA) Year 1971
		
				</p>
			</div>
		
			<div className=" grid grid-cols-5 text-sm  my-2">
				
				
				
				
				{/* district */}
				<div className="fields_print flex text-left justify-start">
					<p className="font-semibold text-left w-14">District</p>
					<span className="me-2">&#58;</span>
					<label for="">------</label>
				</div>
				{/* tehsil */}
				<div className="fields_print flex text-left justify-start">
					<p className="font-semibold text-left w-12">Tehsil</p>
					<span className="me-2">&#58;</span>
					<label for="">------</label>
				</div>
				{/* Patwar Halqa */}
				<div className="fields_print flex text-left justify-start">
					<p className="font-semibold text-left w-24">Patwar Halqa</p>
					<span className="me-2">&#58;</span>
					<label for="">-----</label>
				</div>
				{/* moza */}
				<div className="fields_print flex text-left justify-start">
					<p className="font-semibold text-left w-10">Moza</p>
					<span className="me-2">&#58;</span>
					<label for="">------</label>
				</div>
				{/* mohalla/mozza */}
				<div className="fields_print flex text-left justify-start">
					<p className="font-semibold text-left w-16">Mohalla</p>
					<span className="me-2">&#58;</span>
					<label for="">-----</label>
				</div>
			</div>


{/* <!-- table section  --> */}
<div className=" shadow-md sm:rounded-lg mt-3">
  <table className="w-full border text-sm text-left rtl:text-right text-black dark:text-gray-400">
	  <thead className="text-sm text-white bg-dark-blue">
		  
		  <tr className='text-left'>
			  {/* Voter sr. no  */}
			  <th scope="col" className="px-2 py-1 border">Voter Sr No.</th>
			  {/* house number  */}
			  <th scope="col" className="px-2 py-1 border">House No. </th>
			  {/* Voter name  */}
			  <th scope="col" className="px-2 py-1 border">Voter Name</th>
			  {/* father/husband name  */}
			  <th scope="col" className="px-2 py-1 border">Father/Husband/Mother Name</th>
			  {/* age  */}
			  <th scope="col" className="px-2 py-1 border">Gender</th>
			  {/* age  */}
			  <th scope="col" className="px-2 py-1 border">Age</th>
		  	  {/* Religion  */}
			  <th scope="col" className="px-2 py-1 border">Remarks</th>
		  </tr>
	  </thead>
	  <tbody>
		  <tr className="even:bg-gray-50 border-b text-black text-left">
			  <th scope="row" className='ps-2'>1</th>
			  <td className="px-2 py-1 border">342</td>
			  <td className="px-2 py-1 border">Khaliq Mochi</td>
			  <td className="px-2 py-1 border">Khazir Mochi</td>
			  <td className="px-2 py-1 border">Male</td>
			  <td className="px-2 py-1 border">51</td>
			  <td className="px-2 py-1 border"></td>
		  </tr>
		  <tr className="even:bg-gray-50 border-b text-black text-left">
			  <th scope="row" className='ps-2'>1</th>
			  <td className="px-2 py-1 border">342</td>
			  <td className="px-2 py-1 border">Khaliq Mochi</td>
			  <td className="px-2 py-1 border">Khazir Mochi</td>
			  <td className="px-2 py-1 border">Male</td>
			  <td className="px-2 py-1 border">51</td>
			  <td className="px-2 py-1 border"></td>
		  </tr>
		  <tr className="even:bg-gray-50 border-b text-black text-left">
			  <th scope="row" className='ps-2'>1</th>
			  <td className="px-2 py-1 border">342</td>
			  <td className="px-2 py-1 border">Khaliq Mochi</td>
			  <td className="px-2 py-1 border">Khazir Mochi</td>
			  <td className="px-2 py-1 border">Male</td>
			  <td className="px-2 py-1 border">51</td>
			  <td className="px-2 py-1 border"></td>
		  </tr>
		  <tr className="even:bg-gray-50 border-b text-black text-left">
			  <th scope="row" className='ps-2'>1</th>
			  <td className="px-2 py-1 border">342</td>
			  <td className="px-2 py-1 border">Khaliq Mochi</td>
			  <td className="px-2 py-1 border">Khazir Mochi</td>
			  <td className="px-2 py-1 border">Male</td>
			  <td className="px-2 py-1 border">51</td>
			  <td className="px-2 py-1 border"></td>
		  </tr>
		  <tr className="even:bg-gray-50 border-b text-black text-left">
			  <th scope="row" className='ps-2'>1</th>
			  <td className="px-2 py-1 border">342</td>
			  <td className="px-2 py-1 border">Khaliq Mochi</td>
			  <td className="px-2 py-1 border">Khazir Mochi</td>
			  <td className="px-2 py-1 border">Male</td>
			  <td className="px-2 py-1 border">51</td>
			  <td className="px-2 py-1 border"></td>
		  </tr>
		  <tr className="even:bg-gray-50 border-b text-black text-left">
			  <th scope="row" className='ps-2'>1</th>
			  <td className="px-2 py-1 border">342</td>
			  <td className="px-2 py-1 border">Khaliq Mochi</td>
			  <td className="px-2 py-1 border">Khazir Mochi</td>
			  <td className="px-2 py-1 border">Male</td>
			  <td className="px-2 py-1 border">51</td>
			  <td className="px-2 py-1 border"></td>
		  </tr>
		  <tr className="even:bg-gray-50 border-b text-black text-left">
			  <th scope="row" className='ps-2'>1</th>
			  <td className="px-2 py-1 border">342</td>
			  <td className="px-2 py-1 border">Khaliq Mochi</td>
			  <td className="px-2 py-1 border">Khazir Mochi</td>
			  <td className="px-2 py-1 border">Male</td>
			  <td className="px-2 py-1 border">51</td>
			  <td className="px-2 py-1 border"></td>
		  </tr>
		  <tr className="even:bg-gray-50 border-b text-black text-left">
			  <th scope="row" className='ps-2'>1</th>
			  <td className="px-2 py-1 border">342</td>
			  <td className="px-2 py-1 border">Khaliq Mochi</td>
			  <td className="px-2 py-1 border">Khazir Mochi</td>
			  <td className="px-2 py-1 border">Male</td>
			  <td className="px-2 py-1 border">51</td>
			  <td className="px-2 py-1 border"></td>
		  </tr>
			
  				
		  


		  
		 
	  </tbody>
  </table>
</div>


{/* below table fields  */}
<div className="grid grid-cols-2 mt-2">
	{/* name of applicant */}
	<div className="fields_print flex text-left justify-start ">
		<p className="font-bold text-left w-28">Name of Applicant</p>
		<span className="me-2">&#58;</span>
		<label for="">-----</label>
	</div>
	{/* Dispatch Number */}
	<div className="fields_print flex text-left justify-start ">
		<p className="font-bold text-left w-32">Dispatch Number</p>
		<span className="me-2">&#58;</span>
		<label for="">-----</label>
	</div>
	{/* date of issue */}
	<div className="fields_print flex text-left justify-start ">
		<p className="font-bold text-left w-28">Date of Issue</p>
		<span className="me-2">&#58;</span>
		<label for="">-----</label>
	</div>
	{/* date of application */}
	<div className="fields_print flex text-left justify-start ">
		<p className="font-bold text-left w-32">Date of Application</p>
		<span className="me-2">&#58;</span>
		<label for="">------</label>
	</div>
	{/* transaction number */}
	<div className="fields_print flex text-left justify-start ">
		<p className="font-bold text-left w-28">Transaction No.</p>
		<span className="me-2">&#58;</span>
		<label for="">-----</label>
	</div>
	{/* fees detail */}
	<div className="fields_print flex text-left justify-start ">
		<p className="font-bold text-left w-32">Fees Detail</p>
		<span className="me-2">&#58;</span>
		<label for="">-----</label>
	</div>

</div>

		{/* purpose of extract  */}
	  <div className=" fields_print flex text-left justify-start my-1">
		  <p className="font-bold text-left w-32">Purpose of Extract</p>		  
		  <span className="me-2">&#58;</span>
		  <label for="">-------</label>
	  </div>

	  {/* Election commissioner of Jammu and Kashmir government */}
	  <div className="uppercase fields_print flex justify-center mt-5">
		  <p className="font-bold">Election Registration Officer</p>		  
	  </div>

{/* original Documents  */}
<section>
<div className="text-left mb-2">
		<h5 className=" text-white text-lg font-semi bold m-0 px-1 w-max mt-2 bg-hov-orange rounded-md ">Original Document
		</h5>
	</div>
<img className='w-1/2 my-2' src={Sample_list} alt="" srcset="" />

</section>
{/* <!-- terms & Conditions --> */}
<section className="" id="your-content-div-id">
	<div className="text-left mb-2">
		<h5 className="text-white text-lg font-semi bold m-0 px-1 w-max bg-hov-orange rounded-md">Terms & Conditions</h5>
	</div>
	<div>
		<p className="m-0 text-left ps-4 bg-red-200 py-2 border-l-8 border-red-700 text-xs"><span> <b>1.</b> This document is legally binding and authentic. <br /> <b>2.</b> This is a digitally issued document, no physical signature is required.</span></p>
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

export default ReportTemplate_1971;