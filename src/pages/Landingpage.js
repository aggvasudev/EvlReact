import React, { useEffect } from "react";
import Footer from "../components/Footer";
import LogoSlider from "../components/Logoslider";
import Processflow from "../components/Processflow";
import { Link } from 'react-router-dom';

import Landingheader from "../components/Landingheader";
import Blueheader from "../components/Blueheader";
import ImageSelector from "../components/ImageSelector";
import BannerCarousel from "../components/BannerCarousel";
import DocUsage from "../components/DocUsage";
import Logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";

function Landingpage() {
  const navigate = useNavigate();



  //   const urlParams =window.location.pathname;
  //   useEffect(() => {

  //    if (urlParams === '/evl') {
  //     navigate("404")
  //    // window.location.href='404';
  //   //snavigate('/error');
  // }
  // }, []);
  useEffect(() => {


    let token = sessionStorage.getItem("token");
    if (token) {
      navigate("/evl/dashboard");
    }
  }, []);

  return (
    <div>
      {/* <!-- assecibility header  --> */}
      <Blueheader />
      {/* landing header  */}
      <Landingheader />
      {/* Carousel */}
      <BannerCarousel />

      <div className="bg-blue-100 py-5">
        <div className="lg:mx-16">
          <p className="text-4xl font-semibold">ABOUT US</p>
          <p className="md:text-xl text-base px-4 text-justify">
            Welcome to the official portal of the Chief Electoral Officer, Jammu
            & Kashmir dedicated to serving the citizens of Jammu and Kashmir.
            Our mission is to provide convenient access to digital copies of
            past generated electoral lists, enabling eligible voters to verify
            their registration status and access essential electoral
            information.
          </p>
        </div>
      </div>
      <ImageSelector />
      {/* <DocUsage /> */}
      <Processflow />

      {/* <Gallerysection /> */}
      <LogoSlider />

      {/* contact footer  */}
      <div className="flex items-end text-gray-700 bg-gray-100">
        <div className="w-full flex flex-col flex-wrap px-5 py-4 mx-auto md:items-center lg:items-start md:flex-row md:flex-no-wrap">
          <div className="w-full my-auto h-ful hidden lg:block lg:w-2/5">
            {/* <!-- Chief electoral logo  --> */}
            <div className="">
              <div>
                <img className="w-20 mx-auto" src={Logo} alt="" srcset="" />
              </div>
              <div className="mt-5 leading-normal text-center">
                <p className="font-medium">
                  मुख्य निर्वाचन अधिकारी, जम्मू एवं कश्मीर
                </p>
                <p className="font-bold">
                  Chief Electoral Officer, Jammu & Kashmir
                </p>
                <p className="font-medium reporttemplate_1951 leading-loose">
                  چیف الیکٹورل آفیسر، جموں و کشمیر
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap flex-grow text-left gap-4 md:gap-0 md:pl-20 md:mt-0 md:text-left justify-evenly ">
            <div className="flex flex-col items-left space-y-5 w-72 h-auto">
              <section className="flex flex-col text-left space-y-1">
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                  Chief Electoral Officer
                </h2>
                <p className="text-slate-500 text-sm">Jammu & Kashmir</p>
              </section>
              <section className="space-y-2">
                <div className="flex gap-2">
                  <svg
                    stroke-linejoin="round"
                    stroke-linecap="round"
                    stroke-width="1"
                    fill="none"
                    viewBox="0 0 24 24"
                    className="fill-blue-500 h-5 w-5 stroke-none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <span className="text-slate-500 text-sm">
                    0194-2452654 (KMR)
                  </span>
                </div>
                <div className="flex gap-2">
                  <svg
                    stroke-linejoin="round"
                    stroke-linecap="round"
                    stroke-width="1"
                    fill="none"
                    viewBox="0 0 24 24"
                    className="fill-blue-500 h-5 w-5 stroke-none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <span className="text-slate-500 text-sm">
                    0191-2477519 (JMU)
                  </span>
                </div>
                <div className="flex gap-2">
                  <svg
                    stroke-linejoin="round"
                    stroke-linecap="round"
                    stroke-width="1"
                    fill="none"
                    viewBox="0 0 24 24"
                    className="fill-blue-500 h-5 w-5 stroke-white"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  <span className="text-slate-500 text-sm">e.support[at]netcreativemind[dot]com</span>
                </div>
                <div className="flex gap-2">
                  <svg
                    stroke-linejoin="round"
                    stroke-linecap="round"
                    stroke-width="1"
                    fill="none"
                    viewBox="0 0 24 24"
                    class="fill-blue-500 h-5 w-5 stroke-white"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 4.25 7 13 7 13s7-8.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path>
                  </svg>
                  <span className="text-slate-500 text-sm">Nirwachan Bhawan, Rail Head Complex, Trikuta Nagar, Jammu , 180004</span>
                </div>
              </section>
            </div>

            <div className="flex flex-col items-left space-y-5 w-72 h-auto">
              <section className="flex flex-col text-left space-y-1">
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                  Administrative Secretary Election Department
                </h2>
                <p className="text-slate-500 text-sm">Jammu & Kashmir</p>
              </section>
              <section className="space-y-2">
                <div className="flex gap-2">
                  <svg
                    stroke-linejoin="round"
                    stroke-linecap="round"
                    stroke-width="1"
                    fill="none"
                    viewBox="0 0 24 24"
                    className="fill-blue-500 h-5 w-5 stroke-none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <span className="text-slate-500 text-sm">
                    0194-2452654 (KMR)
                  </span>
                </div>
                <div className="flex gap-2">
                  <svg
                    stroke-linejoin="round"
                    stroke-linecap="round"
                    stroke-width="1"
                    fill="none"
                    viewBox="0 0 24 24"
                    className="fill-blue-500 h-5 w-5 stroke-none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <span className="text-slate-500 text-sm">
                    0191-2477519 (JMU)
                  </span>
                </div>
                {/* <p>For Support</p> */}
                {/* <Link to="/evl/FormValidationPage">
  <button>Raise Support Incident</button>
</Link>  */}

                <div className="flex gap-2">
                  <svg
                    stroke-linejoin="round"
                    stroke-linecap="round"
                    stroke-width="1"
                    fill="none"
                    viewBox="0 0 24 24"
                    className="fill-blue-500 h-5 w-5 stroke-white"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  <span className="text-slate-500 text-sm">e.support[at]netcreativemind[dot]com</span>
                </div>

                

              </section>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Landingpage;
