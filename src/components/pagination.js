import React, { useState, useEffect } from 'react';

const TableWithPagination = ({ userData }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 15; // Maximum rows per page

 
  // Calculate total pages based on fetched data length
  const totalPages = Math.ceil(userData.length / pageSize);

  // Calculate start and end index for the current page
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, userData.length);

  // Filter data for the current page
  const visibleData = userData.slice(startIndex, endIndex);

  // Handle page change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div>
      <table className="min-w-full leading-normal">
        {/* Table headers */}
        <thead>
          <tr>
            <th className="px-2 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Sr No.
            </th>
            <th className="px-2 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Name
            </th>
            <th className="px-2 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Contact
            </th>
            <th className="px-2 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Email
            </th>
            <th className="px-2 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Registration Date
            </th>
          </tr>
        </thead>
        {/* Table body */}
        <tbody>
          {/* Render rows for the current page */}
          {visibleData.map((item, index) => (
            <tr key={index} className='text-left'>
              <td className="px-2 py-2 border-b border-gray-200 bg-white text-sm">{startIndex + index + 1}</td>
              <td className="px-2 py-2 border-b border-gray-200 bg-white text-sm">{item.firstName}</td>
              <td className="px-2 py-2 border-b border-gray-200 bg-white text-sm">{item.mobileNumber}</td>
              <td className="px-2 py-2 border-b border-gray-200 bg-white text-sm">{item.emailId}</td>
              <td className="px-2 py-2 border-b border-gray-200 bg-white text-sm">{item.udf}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* Pagination controls */}
      <div className="flex justify-center mt-4">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-1 mr-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-500 hover:text-gray-100"
        >
          Prev
        </button>
        <span className="px-3 py-1 text-gray-700">
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-1 ml-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-500 hover:text-gray-100"
        >
          Next
        </button>
      </div>

    </div>
  );
};

export default TableWithPagination;
