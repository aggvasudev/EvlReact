import React from "react";
import '../assets/scss/my-sass1.scss';

function Processflow() {
    return(
        <div className="">
            <div className="flex lg:px-16 md:my-8 my-5">
                <hr className="w-full m-auto border-t-2 border-gray-300" />
                <h4 className='text-4xl text-center font-semibold w-full whitespace-nowrap'>
                    Process Flow
                </h4>
                <hr className="w-full m-auto border-t-2 border-gray-300" />
            </div>
        <ul className="process bg-gray-100">
            <li className="process__item">
                <span className="process__number">1</span>
                <span className="process__title uppercase">Register or Login</span>
                {/* <span className="process__subtitle">We analyse your problem and develop a strategy</span> */}
            </li>

            <li className="process__item">
                <span className="process__number">2</span>
                <span className="process__title uppercase">fill the details</span>
                {/* <span className="process__subtitle">We analyse your problem and develop a strategy</span> */}
            </li>

            <li className="process__item">
                <span className="process__number">3</span>
                <span className="process__title uppercase">select your details</span>
                {/* <span className="process__subtitle">We analyse your problem and develop a strategy</span> */}
            </li>

            <li className="process__item">
                <span className="process__number">4</span>
                <span className="process__title">proceed to payment</span>
                {/* <span className="process__subtitle">We analyse your problem and develop a strategy</span> */}
            </li>
            <li className="process__item">
                <span className="process__number">5</span>
                <span className="process__title">Download document</span>
                {/* <span className="process__subtitle">We analyse your problem and develop a strategy</span> */}
            </li>
        </ul>

    </div>
    );
}
export default Processflow