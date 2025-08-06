import React from 'react'
// import Dashboard from './Dashboard'
import Logo from './Logo'
import { Link, Outlet } from 'react-router-dom'
// import GetVoter from './GetVoter'
import AdminnavLinks from './AdminnavLinks'
import samplePDF1 from "../pages/sample.pdf";

function Blueheader() {

  return (
    <div className="bg-dark-blue flex py-1 justify-between px-6">
<div className="flex gap-4">
  <p className='text-white'>
    <p className='text-[#ff671f] font-medium'>
      Visitors: <span>12,847</span>
    </p>        
  </p>
</div>
      <div>
        <a className='text-white hover:underline' href={samplePDF1} target="_blank"
          rel="noreferrer">
          Click For User Manual <span className="reporttemplate_1951">یوزر مینول کےلے یہاں کلک کریں </span>
        </a>
      </div>
    </div>
  )
}

export default Blueheader