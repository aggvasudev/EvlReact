// ErrorPage.js
import React, { useState, useEffect } from 'react';
import LoadingComponent from '../components/LoadingComponent'; // Adjust the import path as needed
import Logo from '../components/Logo'; // Adjust the import path as needed

const Error_page = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-[#ACBFC7]">
      <div className="h-screen">
        <div className="lg:flex sm:flex-col md:flex-row p-5 w-full bottom-0 top-0 absolute drop-shadow-2xl">
          <div className="lg:w-1/3 sm:w-full bg-[#EEEFF1] rounded-lg md:rounded-none">
            <div className="align-middle flex items-center m-5 gap-5 py-4">
              <Logo />
              <h2 className="font-bold text-xl">Chief Electoral Officer J&K</h2>
            </div>
          </div>
          <div className="lg:w-2/3 sm:w-full flex flex-col justify-center bg-white rounded-lg md:rounded-none">
            <h3 className="text-center font-bold text-2xl py-3">ERROR 404. No Page Found</h3>
          </div>
        </div>
      </div>
      <footer className="h-14 w-full bg-dark-blue blue absolute bottom-0">
        <p className="text-center h-full items-center justify-center text-white flex">
          Copyright 2023. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Error_page;
