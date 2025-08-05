// PrintComponent.js
import React from 'react';
// import './PrintStyles.css';
import Logo from '../assets/logo.png'

const PrintComponent = () => {
  return (
    <div className="print-container">
      <div className="watermark">
        <img src={Logo} alt="Watermark" />
      </div>
      {/* <div className="content">
        <h1>Document Title</h1>
        <p>This is the content of the document. It will be printed with a watermark.</p>
      </div> */}
    </div>
  );
};

export default PrintComponent;
