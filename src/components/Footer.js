import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom'
import TermsModal from './TermsModal';
import { v4 as uuidv4 } from 'uuid';

function Footer() {

  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (e) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const getDeviceId = () => {
  let deviceId = localStorage.getItem('deviceId');
  
  if (!deviceId) {
    deviceId = uuidv4();
    localStorage.setItem('deviceId', deviceId);
  }
  
  return deviceId;
};
  
 const [deviceId, setDeviceId] = useState('');

  useEffect(() => {
    const id = getDeviceId();
    setDeviceId(id);
  }, []);

  return (
    <footer className="h-6 px-5 flex justify-between w-full bg-dark-blue blue sticky top-full">
      <p className="text-center h-full items-center justify-center text-white flex">Copyright 2024. All rights reserved.</p>
      {/* <h2 className="text-center h-full items-center justify-center text-white flex">Device ID: {deviceId}</h2> */}
      <div>
        <Link
          to="/Landingpageabout"
          className="text-center h-full items-center justify-center text-white flex"
          onClick={openModal}
        >
          Payment Terms & Conditions
        </Link>


        <TermsModal isOpen={isModalOpen} onClose={closeModal} />
      </div>
    </footer>
  )
}

export default Footer