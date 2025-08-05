import { useEffect } from "react"
import { useRef } from 'react';
import jsPDF from 'jspdf';
import { Link, useNavigate } from "react-router-dom";
import paymentgateway from '../assets/paymentgateway.png'


function Report_choose() {
	const reportTemplateRef = useRef(null);

	return (

        <div className="overflow-hidden">
            <button className="opacity-100 h-screen w-screen z-10 overflow-hidden">
            <Link className="text-red-600 font-semibold px-1 bg-paymentgateway h-screen w-screen flex bg-cover" to="Paymentsuccess">
                </Link>
            </button>
            {/* <img src={paymentgateway} /> */}
        </div>
		
		
	);
}

export default Report_choose;