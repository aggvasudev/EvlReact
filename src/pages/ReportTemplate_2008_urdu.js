import React, { useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import Logo from '../components/Logo';
import Barcode from '../assets/barcode.png';
import Sample_list from '../assets/sample list.jpg';

const ReportTemplate_2008 = () => {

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
				<p className=" reporttemplate_1951 text-center font-semibold my-3 leading-8 uppercase">جموں و کشمیر
					<span>(S09)</span>فہرست رائے دہندگان سال ۲۰۰۸؁ ٔ ریاست </p>

				<section className='mt-4 reporttemplate_1951'>
					<div className="flex justify-center gap-x-32 my-2">
						{/* Assembly part number */}
						<div className="fields_print flex text-right justify-end">
							<label for="">-----</label>
							<span className="me-2">&#58;</span>
							<p className="font-semibold text-right w-24 me-10">اسمبلی حصہ نمبر</p>
						</div>
						{/* NUMBER AND NAME OF ASSEMBLY CONSTITUENCY AND STATUS */}
						<div className="fields_print flex text-right justify-end">
							<label for="">------</label>
							<span className="me-2">&#58;</span>
							<p className="font-semibold text-right">نمبر و نام اسمبلی حلقہ انتخاب و حیثیت نشست </p>
						</div>
					</div>

					<div className='flex justify-center'>
						<hr className=' ' />
					</div>

					<div className="flex justify-center gap-x-32 my-2">
						{/* parliament part number */}
						<div className="fields_print flex text-right justify-end">
							<label for="">------</label>
							<span className="me-2">&#58;</span>
							<p className="font-semibold text-right w-24 me-10">پارلیمانی حصہ نمبر</p>
						</div>
						{/* number, Name and status of parliamentary constituency */}
						<div className="fields_print flex text-right justify-end">
							<label for="">------</label>
							<span className="me-2">&#58;</span>
							<p className="font-semibold text-right">نمبر نام و حیثیت نشست پارلیمانی حلقہ انتخاب جسمیں
								اسمبلی
								حلقہ انتخاب واقعہ ہے </p>
						</div>

					</div>
				</section>
				{/* <p className="text-center mb-0 font-semibold">Legislative assembly electoral roll (1971)</p> */}
			</div>
			<div className="header_print flex-col flex outline outline-offset-2 h-fit">
				<img className="w-20" src={Barcode} alt="" srcset="" />
				<label className="text-center bg-white bold" for="">FG5456RD</label>
			</div>
		</div>
	</section>

	{/*
	<!-- top fields --> */}

	<section className="reporttemplate_1951 mt-5">
		{/* DETAILS OF REVISION .1 */}
		<div className="fields_print flex text-right justify-end my-3 border">
			<p className="font-semibold text-right">تفاصیل نظر ثانی </p>
		</div>
		<div className="grid grid-cols-2 ">
			{/* left section */}
			<div className='border'>
				{/* IDENTIFICATION OF VOTER LIST */}
				<div className="fields_print flex text-right justify-end">
					<label className='w-24' for="">-----</label>
					<span className="me-2">&#58;</span>
					<p className="font-semibold text-right w-28">فہرست کی پہچان</p>
				</div>
				{/* Basic voter list 2005 including all supplements which were present before the revision year 2008 */}
				<div className="fields_print flex text-right justify-end my-3">
					<p className="font-semibold text-right">بنیادی فہرست ۲۰۰۵؁ بشمولہ تمام ضمیمہ جات جو لہ نظر ثانی سال
						۲۰۰۸؁ سے پہلے موجود تھے </p>
				</div>
			</div>
			{/* right section */}
			<div className='border'>
				{/* YEAR OF REVISION*/}
				<div className="fields_print flex text-right justify-end">
					<label className='w-24' for="">-----</label>
					<span className="me-2">&#58;</span>
					<p className="font-semibold text-right w-32">سال نظر ثانی</p>
				</div>
				{/* DATE OF ELIGIBILITY */}
				<div className="fields_print flex text-right justify-end">
					<label for="">------</label>
					<span className="me-2">&#58;</span>
					<p className="font-semibold text-right w-32">تاریخ اہلیت </p>
				</div>
				{/* type of revision */}
				<div className="fields_print flex text-right justify-end">
					<label className='w-24' for="">------</label>
					<span className="me-2">&#58;</span>
					<p className="font-semibold text-right w-32">قسم نظر ثانی</p>
				</div>
				{/* date of publication */}
				<div className="fields_print flex text-right justify-end">
					<label for="">------</label>
					<span className="me-2">&#58;</span>
					<p className="font-semibold text-right w-32">تاریخ اشاعت </p>
				</div>
			</div>

		</div>

	</section>

	{/* 2nd section */}
	<section className="reporttemplate_1951 mt-5">
		{/* Details of mohallas (polling area) 2 */}
		<div className="fields_print flex text-right justify-end my-3 border">
			<p className="font-semibold text-right"><span>(پولنگ ایریا )</span>تفاصیل محلہ جات</p>
		</div>
		<div className="grid grid-cols-2 ">
			{/* left section */}
			<div className='border'>
				{/* actual village */}
				<div className="fields_print flex text-right justify-end border">
					<label className='w-24' for="">-----</label>
					<span className="me-2">&#58;</span>
					<p className="font-semibold text-right w-32">اصل گاؤں </p>
				</div>
				{/* ward number */}
				<div className="fields_print flex text-right justify-end border">
					<label for="">------</label>
					<span className="me-2">&#58;</span>
					<p className="font-semibold text-right w-32">وارڈ نمبر</p>
				</div>
				{/* tehsil */}
				<div className="fields_print flex text-right justify-end border">
					<label className='w-24' for="">------</label>
					<span className="me-2">&#58;</span>
					<p className="font-semibold text-right w-32">تحصیل</p>
				</div>
				{/* police station*/}
				<div className="fields_print flex text-right justify-end border">
					<label for="">------</label>
					<span className="me-2">&#58;</span>
					<p className="font-semibold text-right w-32">پولیس اسٹیشن</p>
				</div>
				{/* post office */}
				<div className="fields_print flex text-right justify-end border">
					<label className='w-24' for="">------</label>
					<span className="me-2">&#58;</span>
					<p className="font-semibold text-right w-32">ڈاکخانہ</p>
				</div>
				{/* tehsil */}
				<div className="fields_print flex text-right justify-end border">
					<label for="">------</label>
					<span className="me-2">&#58;</span>
					<p className="font-semibold text-right w-32">تحصیل</p>
				</div>
				{/* District */}
				<div className="fields_print flex text-right justify-end border">
					<label className='w-24' for="">-----</label>
					<span className="me-2">&#58;</span>
					<p className="font-semibold text-right w-32">ضلع</p>
				</div>
				{/*pincode */}
				<div className="fields_print flex text-right justify-end border">
					<label for="">------</label>
					<span className="me-2">&#58;</span>
					<p className="font-semibold text-right w-32">پن کوڈ</p>
				</div>
			</div>

			{/* right section */}
			<div className='border'>
				{/* District */}
				<div className="fields_print flex flex-col justify-center mt-5">
					<p className="font-semibold">فہرست رائے دہندگان میں شامل مواضعات و محلہ جات</p>
					{/* <span className="me-2">&#58;</span> */}
					<label className='my-4' for="">-----</label>
				</div>

			</div>

		</div>

	</section>


{/* 3rd section  */}
	<section className="reporttemplate_1951 mt-5">
		{/*  Details of polling station 3. */}
		<div className="fields_print flex text-right justify-end my-3 border">
			<p className="font-semibold text-right"><span>(پولنگ اسٹیشن )</span>تفاصیل مرکز رائے دہی </p>
		</div>
		<div className="grid grid-cols-2 ">
			{/* left section */}
			<div className='border'>
				
			</div>
			{/* right section */}
			<div className='border'>
				{/* No. and name of polling station */}
				<div className="fields_print flex text-right justify-end mt-2">
					<label className='w-24' for="">------</label>
					<span className="me-2">&#58;</span>
					<p className="font-semibold text-right"><span> (پولنگ اسٹیشن )</span>نمبر و نام مرکز رائے دہی</p>
				</div>
				{/* location */}
				<div className="fields_print flex text-right justify-end my-4">
					<label for="">------</label>
					<span className="me-2">&#58;</span>
					<p className="font-semibold text-right">مقام مرکز رائےدہی</p>
				</div>
			</div>

		</div>

	</section>
	{/*
	<!-- table section  --> */}
	<div className="reporttemplate_1951 mx-2 shadow-md sm:rounded-lg mt-3">
		<table className="w-full text-sm text-left rounded-md rtl:text-right text-black dark:text-gray-400">
			<thead className="text-sm text-white uppercase bg-dark-blue">

				<tr className='text-right'>
					{/* card no */}
					<th scope="col" className="px-2 py-1">شناختی کارڈ نمبر</th>
					{/* age */}
					<th scope="col" className="px-2 py-1">عمر</th>
					{/* gender */}
					<th scope="col" className="px-2 py-1">جنس</th>
					{/* name of relation */}
					<th scope="col" className="px-2 py-1">نام رشتہ</th>
					{/* relation */}
					<th scope="col" className="px-2 py-1">رشتہ</th>
					{/* voter name */}
					<th scope="col" className="px-2 py-1">ووٹر کا نام</th>
					{/* house number */}
					<th scope="col" className="px-2 py-1">نمبر خانہ</th>
					{/* voter sr. no */}
					<th scope="col" className="px-2 py-1">نمبر شمار</th>
				</tr>
			</thead>
			<tbody>
				<tr className="even:bg-gray-50 border-b text-black text-right">
					{/* card no */}
					<td className="px-2 py-1">JK0257829</td>
					{/* age */}
					<td className="px-2 py-1">۷۵</td>
					{/* gender */}
					<td className="px-2 py-1">مرد</td>
					{/* name of relation */}
					<td className="px-2 py-1">جمال شیر گوجری</td>
					{/* relation */}
					<td className="px-2 py-1">امود شیر گوجری</td>
					{/* voter name */}
					<td className="px-2 py-1">امود شیر گوجری</td>
					{/* house number */}
					<td className="px-2 py-1">۱</td>
					{/* voter sr No */}
					<td className="px-2 py-1">۵۶</td>
				</tr>
				<tr className="even:bg-gray-50 border-b text-black text-right">
					{/* card no */}
					<td className="px-2 py-1">JK0257829</td>
					{/* age */}
					<td className="px-2 py-1">۷۵</td>
					{/* gender */}
					<td className="px-2 py-1">مرد</td>
					{/* name of relation */}
					<td className="px-2 py-1">جمال شیر گوجری</td>
					{/* relation */}
					<td className="px-2 py-1">امود شیر گوجری</td>
					{/* voter name */}
					<td className="px-2 py-1">امود شیر گوجری</td>
					{/* house number */}
					<td className="px-2 py-1">۱</td>
					{/* voter sr No */}
					<td className="px-2 py-1">۵۶</td>
				</tr>
				<tr className="even:bg-gray-50 border-b text-black text-right">
					{/* card no */}
					<td className="px-2 py-1">JK0257829</td>
					{/* age */}
					<td className="px-2 py-1">۷۵</td>
					{/* gender */}
					<td className="px-2 py-1">مرد</td>
					{/* name of relation */}
					<td className="px-2 py-1">جمال شیر گوجری</td>
					{/* relation */}
					<td className="px-2 py-1">امود شیر گوجری</td>
					{/* voter name */}
					<td className="px-2 py-1">امود شیر گوجری</td>
					{/* house number */}
					<td className="px-2 py-1">۱</td>
					{/* voter sr No */}
					<td className="px-2 py-1">۵۶</td>
				</tr>
				<tr className="even:bg-gray-50 border-b text-black text-right">
					{/* card no */}
					<td className="px-2 py-1">JK0257829</td>
					{/* age */}
					<td className="px-2 py-1">۷۵</td>
					{/* gender */}
					<td className="px-2 py-1">مرد</td>
					{/* name of relation */}
					<td className="px-2 py-1">جمال شیر گوجری</td>
					{/* relation */}
					<td className="px-2 py-1">امود شیر گوجری</td>
					{/* voter name */}
					<td className="px-2 py-1">امود شیر گوجری</td>
					{/* house number */}
					<td className="px-2 py-1">۱</td>
					{/* voter sr No */}
					<td className="px-2 py-1">۵۶</td>
				</tr>
				<tr className="even:bg-gray-50 border-b text-black text-right">
					{/* card no */}
					<td className="px-2 py-1">JK0257829</td>
					{/* age */}
					<td className="px-2 py-1">۷۵</td>
					{/* gender */}
					<td className="px-2 py-1">مرد</td>
					{/* name of relation */}
					<td className="px-2 py-1">جمال شیر گوجری</td>
					{/* relation */}
					<td className="px-2 py-1">امود شیر گوجری</td>
					{/* voter name */}
					<td className="px-2 py-1">امود شیر گوجری</td>
					{/* house number */}
					<td className="px-2 py-1">۱</td>
					{/* voter sr No */}
					<td className="px-2 py-1">۵۶</td>
				</tr>
				<tr className="even:bg-gray-50 border-b text-black text-right">
					{/* card no */}
					<td className="px-2 py-1">JK0257829</td>
					{/* age */}
					<td className="px-2 py-1">۷۵</td>
					{/* gender */}
					<td className="px-2 py-1">مرد</td>
					{/* name of relation */}
					<td className="px-2 py-1">جمال شیر گوجری</td>
					{/* relation */}
					<td className="px-2 py-1">امود شیر گوجری</td>
					{/* voter name */}
					<td className="px-2 py-1">امود شیر گوجری</td>
					{/* house number */}
					<td className="px-2 py-1">۱</td>
					{/* voter sr No */}
					<td className="px-2 py-1">۵۶</td>
				</tr>
				<tr className="even:bg-gray-50 border-b text-black text-right">
					{/* card no */}
					<td className="px-2 py-1">JK0257829</td>
					{/* age */}
					<td className="px-2 py-1">۷۵</td>
					{/* gender */}
					<td className="px-2 py-1">مرد</td>
					{/* name of relation */}
					<td className="px-2 py-1">جمال شیر گوجری</td>
					{/* relation */}
					<td className="px-2 py-1">امود شیر گوجری</td>
					{/* voter name */}
					<td className="px-2 py-1">امود شیر گوجری</td>
					{/* house number */}
					<td className="px-2 py-1">۱</td>
					{/* voter sr No */}
					<td className="px-2 py-1">۵۶</td>
				</tr>
				<tr className="even:bg-gray-50 border-b text-black text-right">
					{/* card no */}
					<td className="px-2 py-1">JK0257829</td>
					{/* age */}
					<td className="px-2 py-1">۷۵</td>
					{/* gender */}
					<td className="px-2 py-1">مرد</td>
					{/* name of relation */}
					<td className="px-2 py-1">جمال شیر گوجری</td>
					{/* relation */}
					<td className="px-2 py-1">امود شیر گوجری</td>
					{/* voter name */}
					<td className="px-2 py-1">امود شیر گوجری</td>
					{/* house number */}
					<td className="px-2 py-1">۱</td>
					{/* voter sr No */}
					<td className="px-2 py-1">۵۶</td>
				</tr>

			</tbody>
		</table>
	</div>

	{/* below the table fields */}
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

{/* Election commissioner of Jammu and Kashmir */}
<div className="reporttemplate_1951 fields_print flex justify-center mt-5">
	<p className="font-bold">الیکشن کمیشنر  جموں و کشمیر </p>		  
</div>

	<section>
		<div className="text-left mb-2">
			<h5 className="text-white text-lg font-semi bold m-0 px-1 w-max mt-2 bg-hov-orange rounded-md reporttemplate_1951">اوریجنل
				ڈاکومنٹ
			</h5>
		</div>
		<img className='w-1/2 my-2' src={Sample_list} alt="" srcset="" />

	</section>

	{/*
	<!-- bottom fields --> */}
	<section className="" id="your-content-div-id">
		<div className="text-left mb-2">
			<h5 className="text-white text-lg font-semi bold m-0 px-1 w-max bg-hov-orange rounded-md reporttemplate_1951 ">شرائط  و ضوابط
			</h5>
		</div>
		<div>
			<p className="m-0 text-left ps-4 bg-red-200 py-2 border-l-8 border-red-700 text-xs"><span> Unauthorized use
					or dissemination of this government document is strictly prohibited and may
					result in legal consequences.
				</span></p>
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

export default ReportTemplate_2008;