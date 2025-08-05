import React, { useState } from 'react';
import image1 from '../assets/Images/usermanual/3.png';
import image2 from '../assets/Images/usermanual/4.png';
import image3 from '../assets/Images/usermanual/5.png';


const UserManual = ({ onClose }) => {
    const images = [image1, image2, image3];

    const [currentIndex, setCurrentIndex] = useState(0);

    const handleNext = () => {
        if (currentIndex < images.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            sessionStorage.setItem("newuser",2);
            onClose();
        }
    };

    return (
        <div className="user-manual">
            <img src={images[currentIndex]} alt={`Step ${currentIndex + 1}`} />
            <div className="buttons">
                {/* {currentIndex === 0 && (
                    
                    <button onClick={onClose}>Skip</button>
                    
                )} */}
                <button onClick={handleNext}>
                    {currentIndex === images.length - 1 ? 'Done' : 'Next'}
                </button>
            </div>
        </div>
    );
};

export default UserManual;