import { NavLink } from "react-router-dom"
import links from "../utils/links";
import { useNavigate } from 'react-router-dom'; // If using React Router
import React, { useState } from 'react'

    function NavLinks() {
        const [isHovered, setIsHovered] = useState(false);
        const navigate = useNavigate(); // For React Router navigation
    
        const handleClick = () => {
            // Option 1: Navigate using React Router (if you're using it)
            navigate('/evl/FormValidationPageLogin');
    
        };
        return (
            <div>
                {
                    links.map(link => {
                        const { id, text, path, icon } = link;
                        return (
                            <NavLink to={path} key={id}
                                className={({ isActive }) => isActive ? `flex items-center p-4 mb-4 text-white rounded-lg bg-hov-orange transition-all text-transform: capitalize` : `flex items-center p-4 mb-4 text-white rounded-lg hover:bg-hov-orange bg-dark-blue transition-all text-transform: capitalize`}
                            > <span>{icon}</span>&nbsp;{text}</NavLink>
                        )
                    })
                }
                 <button
                className="flex gap-1 fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 ease-in-out animate-bounce z-50"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={handleClick}
                title="Give Feedback"
            >
                {/* Clean Envelope Icon */}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className={`h-6 w-6 transition-transform duration-300 ${isHovered ? 'rotate-12' : 'rotate-0'
                        }`}
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                </svg>
                <p>Raise Support Incident</p>
                </button>
            </div>
        )
    }
export default NavLinks