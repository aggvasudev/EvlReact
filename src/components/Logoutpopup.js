import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const LogoutButton = () => {
    const [sessionExpired, setSessionExpired] = useState(false);

  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    setShowPopup(true);
  };

  const handleConfirmLogout = () => {
    setSessionExpired(true);
    sessionStorage.clear();
    //sessionStorage.setItem("mobileNumber", null);
    // sessionStorage.setItem("token", null);
    // sessionStorage.setItem("id", null);

    setShowPopup(false);
    navigate('/evl'); // Navigate to home
    // window.location.reload();
    // setTimeout(() => {
    //       // window.location.reload();
    //       navigate('/');
    //     }, 3000);
  };

  const handleCancelLogout = () => {
    setShowPopup(false);
  };

  return (
    <div>
      <Link
        to="#"
        onClick={handleLogoutClick}
        className="flex items-center p-4 mb-4 text-white rounded-lg hover:bg-hov-orange bg-dark-blue transition-all text-transform: capitalize"
      >
        <svg
          className="w-5 h-5 text-white transition duration-75 group-hover:text-gray-900 dark:group-hover:text-white"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 22 21"
        >
          <path d="M16.975 11H10V4.025a1 1 0 0 0-1.066-.998 8.5 8.5 0 1 0 9.039 9.039.999.999 0 0 0-1-1.066h.002Z" />
          <path d="M12.5 0c-.157 0-.311.01-.565.027A1 1 0 0 0 11 1.02V10h8.975a1 1 0 0 0 1-.935c.013-.188.028-.374.028-.565A8.51 8.51 0 0 0 12.5 0Z" />
        </svg>
        <p className='ps-1'>Logout</p>
      </Link>

      {showPopup && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center w-screen">
          <div className="bg-white p-6 rounded-lg">
            <p>Are you sure you want to logout?</p>
            <div className="mt-4 flex justify-end">
              <button
                onClick={handleConfirmLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-lg mr-2"
              >
                Yes
              </button>
              <button
                onClick={handleCancelLogout}
                className="px-4 py-2 bg-gray-300 text-black rounded-lg"
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LogoutButton;
