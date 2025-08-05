import { useEffect } from "react"
import { useRef } from 'react';
import jsPDF from 'jspdf';
import { useNavigate } from "react-router-dom";
import ReportTemplate_1951 from "./ReportTemplate_1951";
import ReportTemplate_1951_urdu from "./ReportTemplate_1951_urdu";
import ReportTemplate_1957 from "./ReportTemplate_1957";
import ReportTemplate_1957_urdu from "./ReportTemplate_1957_urdu";
import ReportTemplate_1971 from "./ReportTemplate_1971";
import ReportTemplate_1971_urdu from "./ReportTemplate_1971_urdu";
import ReportTemplate_2008 from "./ReportTemplate_2008";
import ReportTemplate_2008_urdu from "./ReportTemplate_2008_urdu";

function Payment() {
	const reportTemplateRef = useRef(null);



	return (
		<div>
			<div ref={reportTemplateRef}>
				{/* <ReportTemplate_1951 /> */}
				{/* <ReportTemplate_1951_urdu /> */}
				{/* <ReportTemplate_1957 /> */}
				{/* <ReportTemplate_1957_urdu /> */}
				{/* <ReportTemplate_1971 /> */}
				{/* <ReportTemplate_1971_urdu /> */}
				{/* <ReportTemplate_2008 /> */}
				{/* <ReportTemplate_2008_urdu /> */}
			</div>
			
			<div className="flex justify-center my-4">
				<button className="button btn_print cursor-pointer group relative flex gap-1.5 px-8 py-2 bg-black bg-opacity-80 text-[#f1f1f1] rounded-xl hover:bg-opacity-70 transition font-semibold shadow-md" onClick={() => window.print()}>PRINT</button>
			</div>
		</div>
		
	);
}

export default Payment;