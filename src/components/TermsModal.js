import React from 'react';

const TermsModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Payment Terms & Conditions</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <div className="space-y-6">
          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Terms and Conditions</h3>
            <p className="text-gray-700">For payment related queries Customer can contact at pgsupport@billdesk.com.</p>
          </div>

          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Cancellation Policy</h3>
            <p className="text-gray-700">No amount shall be deducted in case of order cancellation.</p>
          </div>

          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Refund Policy</h3>
            <ol className="list-decimal list-inside text-gray-700">
              <li>Full refund will be credited back into customer's account within 48 hours in case of order failure, after deducting bank's processing charges (if any).</li>
              <li>In case, the refund not received within the stipulated time, kindly contact bank's customer care.</li>
            </ol>
          </div>

          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Privacy Policy</h3>
            <p className="text-gray-700">No credentials shall be saved for card, UPI or any payment method.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsModal;