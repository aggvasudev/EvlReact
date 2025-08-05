import React, { useState } from "react";
import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";


const DatePickerc = ({ fromdate, setfromdate, todate, settodate }) => {

  // console.log({todate});
  return (
    <selection className="flex gap-3">
      <div className="flex gap-2 items-center">
        <h2 className="text-gray-600 text-left font-semibold">From Date</h2>
        <DatePicker className="rounded-md w-32" selected={fromdate} onChange={(date) => setfromdate(date)} />
      </div>
      <div className="flex gap-2 items-center">
        <h2 className="text-gray-600 text-left font-semibold">To Date</h2>
        <DatePicker className="rounded-md w-32" selected={todate} onChange={(date) => settodate(date)} />
      </div>
    </selection>
  );
};
export default DatePickerc