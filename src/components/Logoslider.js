import React, { useState } from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Logo1 from '../assets/Logos/AffidavitPortaleng.jpg'
import Logo2 from '../assets/Logos/ngrs.png'
import Logo3 from '../assets/Logos/rti.png'
import Logo4 from '../assets/Logos/sveep.png'
import Logo5 from '../assets/Logos/eci-new-logo.png'
import Logo6 from '../assets/Logos/votersserviceportal.jpg'


export default function LogoSlider() {
    var settings = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 3,
      slidesToScroll: 1,
      autoplay: true,
    speed: 3000,
    autoplaySpeed: 3000,
    };
    return (
      <div className='bg-blue-100'>
          {/* <div className="flex lg:px-16 md:my-8 my-5">
              <hr className="w-full m-auto border-t-2 border-gray-300" />
              <hr className="w-full m-auto border-t-2 border-gray-300" />
          </div> */}

    <Slider {...settings} className='overflow-hidden md:px-16 py-4'>
      <a href='https://affidavit.eci.gov.in/' target="_blank">
        <img src={Logo1} className='w-full px-1 h-auto mx-auto' />
      </a>
      <a href='https://ngsp.eci.gov.in/' target="_blank">
      <img src={Logo2} className='w-full px-1 h-auto mx-auto' />
      </a>
      <a href='https://rti.eci.nic.in/' target="_blank">
      <img src={Logo3} className='w-full px-1 h-auto mx-auto' />
      </a>
      <a href='https://ecisveep.nic.in/' target="_blank">
      <img src={Logo4} className='w-full px-1 h-auto mx-auto' />
      </a>
      <a href='https://www.eci.gov.in/' target="_blank">
      <img src={Logo5} className='w-full px-1 h-auto mx-auto' />
      </a>
      <a href='https://voters.eci.gov.in/' target="_blank">
      <img src={Logo6} className='w-full px-1 h-auto mx-auto' />
      </a>
    </Slider>
      </div>
  );
  }
// const LogoSlider = () => {
//     const [settings] = useState({
//       dots: true,
//       infinite: true,
//       slidesToShow: 4,
//       slidesToScroll: 1,
//       autoplay: true,
//       speed: 3000,
//       autoplaySpeed: 3000,
//       cssEase: 'linear',
//     });
//     const logos = [
//         '../assets/Logos/india-gov.png',
//         '../assets/Logos/Mygov.png',
//         '../assets/Logos/Make_In_India.png',
//       ];
//     return (
//       <div>
//         <h2>Proudly Supported by</h2>
//         <Slider {...settings}>
//         {logos.map((logo, index) => (
//           <div key={index} className="container">
//             <img src={logo} alt='logo' />
//           </div>
//         ))}
//         </Slider>
//       </div>
//     );
//   };
//   export default LogoSlider;