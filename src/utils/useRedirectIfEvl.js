// useRedirectIfEvl.js
import React from 'react';
import { useLocation } from 'react-router-dom';

const useRedirectIfEvl = () => {
  console.log('inside useRedirectIfEvl hook');
  const location = useLocation();
    console.log('Current Path:', location.pathname); // Log the current path

    // You can return anything you want from this hook
    return {
        location
    };
};

export default useRedirectIfEvl;
