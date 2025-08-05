import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Landingheader from "../components/Landingheader";

// If you use FontAwesome, make sure it's loaded globally (e.g. in index.html)

const FormValidationPage = () => {
    const [formData, setFormData] = useState({
        subject: '',
        desc: '',
        email: '',
    });
    const [fileName, setFileName] = useState('');
    const [file, setFile] = useState(null);
    const [showDialog, setShowDialog] = useState(false);
    const formRef = useRef(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const sizeMB = file.size / 1024 / 1024;
            if (sizeMB > 125) {
                alert('File size exceeds 125 MB');
                return;
            }
            setFile(file);
            setFileName(file.name);
        }
    };

    const removeAttachment = () => {
        setFile(null);
        setFileName('');
    };

    const validateForm = () => {
        if (!formData.subject.trim()) {
            alert('Please enter Issue name');
            return false;
        }
        const email = formData.email.trim();
        const emailRegex = /^[\w.%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
        if (!email || !emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return false;
        }
        return true;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        setShowDialog(true);
    };

    const confirmSubmit = () => {
        setShowDialog(false);

        const form = formRef.current;
        if (form) {
            // Add form submission event listener
            form.addEventListener('submit', handleFormSubmit);
            form.submit();
        }
    };

    const handleFormSubmit = (e) => {
        window.location.href = '/Thankyou';;
    };

    const cancelSubmit = () => {
        setShowDialog(false);
    };
    // Add this to your component
    const dialogRef = useRef(null);

    useEffect(() => {
        if (showDialog && dialogRef.current) {
            dialogRef.current.showModal();
        } else if (!showDialog && dialogRef.current) {
            dialogRef.current.close();
        }
    }, [showDialog]);
    return (
        <div>
            {/* Accessibility header */}
            <div className="bg-dark-blue flex py-1 justify-between px-6">
                {/* Contact number */}
                <div className="flex gap-4">
                    <div className="flex">
                        <i className="fa-solid fa-phone py-1 text-white"></i>
                        <p className="text-white px-2">
                            Jammu- <span>7006424772</span>
                        </p>
                    </div>
                    <div className="flex">
                        <i className="fa-solid fa-phone py-1 text-white"></i>
                        <p className="text-white px-2">
                            Kashmir- <span>7006424772</span>
                        </p>
                    </div>
                </div>

                {/* Home button */}
                <div>
                    <button className="text-orange-500">
                        <Link to="/" className="z-10">
                            <i className="fa-solid fa-house text-white"></i>
                        </Link>
                    </button>
                </div>
            </div>

            {/* Landing header */}
            <Landingheader />

            {showDialog && (
                <dialog
                    ref={dialogRef}
                    className="backdrop:bg-black/50 backdrop:backdrop-blur-sm rounded-2xl border-0 shadow-2xl max-w-md w-full p-0 fixed inset-0 z-50"
                    id="customConfirm"
                >
                    <div className="bg-white rounded-2xl overflow-hidden">
                        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
                            <div className="flex items-center">
                                <div className="bg-white/20 p-2 rounded-lg mr-3">
                                    <i className="fas fa-external-link-alt text-white"></i>
                                </div>
                                <h3 className="text-lg font-semibold text-white">Confirm Submission</h3>
                            </div>
                        </div>

                        <div className="p-6">
                            <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                                Submitting this form will redirect you to
                                <a
                                    href="Thankyou"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 hover:text-blue-800 font-medium underline ml-1"
                                >
                                    the thank you page
                                </a>
                                . Do you want to continue?
                            </p>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => confirmSubmit()}
                                    className="flex-1 bg-blue-600 text-white font-semibold py-2.5 px-4 rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 text-center"
                                >
                                    <i className="fas fa-check mr-2"></i>
                                    Yes
                                </button>
                                <button
                                    onClick={() => cancelSubmit()}
                                    className="flex-1 bg-slate-100 text-slate-700 font-semibold py-2.5 px-4 rounded-lg hover:bg-slate-200 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
                                >
                                    <i className="fas fa-times mr-2"></i>
                                    No
                                </button>
                            </div>
                        </div>
                    </div>
                </dialog>
            )}


            <div className="max-w-2xl mx-auto my-5">
                <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6">
                        <div className="flex items-center">
                            <div className="bg-white/20 p-3 rounded-lg mr-4">
                                <i className="fas fa-bug text-white text-xl"></i>
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-white text-left">Raise Your Incident</h1>
                                <p className="text-blue-100 text-sm mt-1 text-left">Welcome to the Feedback Page of Chief Electoral Officer, Jammu & Kashmir</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-8">
                        <form
                            onSubmit={handleSubmit}
                            ref={formRef}
                            name="fileabugform"
                            method="post"
                            action="https://projects.zoho.in/portal/netcreativeminddotcom/addbugfromiframe.do"
                            encType="multipart/form-data"
                            className="space-y-6"
                        >
                            <input type="hidden" name="projId" value="projects-b1fc37c9b9b70bf1a5cfa9a65190034a8837ada760ac978015174bc9edefe59a" />
                            <input type="hidden" name="fId" value="projects-0cf22504f0259f13862096206e6845e710c00fd9e9d963b3577943f9af7fa3e3" />

                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-slate-700 text-left">
                                    Issue Name <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder-slate-400 bg-slate-50 focus:bg-white hover:border-slate-400"
                                        placeholder="Enter a brief description of the issue"
                                        required
                                    />
                                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                        <i className="fas fa-exclamation-circle text-slate-400"></i>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-slate-700 text-left">
                                    Issue Description
                                </label>
                                <div className="relative">
                                    <textarea
                                        rows="4"
                                        name="desc"
                                        value={formData.desc}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder-slate-400 bg-slate-50 focus:bg-white resize-none hover:border-slate-400"
                                        placeholder="Provide detailed information about the issue, including steps to reproduce..."
                                    ></textarea>
                                    <div className="absolute top-3 right-3 pointer-events-none">
                                        <i className="fas fa-align-left text-slate-400"></i>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-slate-700 text-left">
                                    Attach File
                                </label>
                                <div className="relative">
                                    <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-blue-400 transition-all duration-300 hover:bg-slate-50 group">
                                        <div className="space-y-3">
                                            <div className="mx-auto w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                                                <i className="fas fa-cloud-upload-alt text-slate-400 text-xl group-hover:text-blue-500 transition-colors"></i>
                                            </div>
                                            <div>
                                                <p className="text-slate-600 font-medium">Drop files or add attachments here...</p>
                                                <p className="text-slate-400 text-sm mt-1">Maximum file size: 125MB</p>
                                            </div>
                                        </div>
                                        <input
                                            type="file"
                                            name="uploadfile"
                                            onChange={handleFileChange}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        />
                                    </div>
                                </div>

                                {fileName && (
                                    <div
                                        onClick={removeAttachment}
                                        className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg cursor-pointer hover:bg-green-100 transition-colors"
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center">
                                                <i className="fas fa-file text-green-600 mr-2"></i>
                                                <span className="text-green-800 font-medium">{fileName}</span>
                                            </div>
                                            <button type="button" className="text-red-500 hover:text-red-700 transition-colors">
                                                <i className="fas fa-times"></i>
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-slate-700 text-left">
                                    Email Address <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 pl-12 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder-slate-400 bg-slate-50 focus:bg-white hover:border-slate-400"
                                        placeholder="your.email@example.com"
                                        required
                                    />
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <i className="fas fa-envelope text-slate-400"></i>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <i className="fas fa-info-circle text-amber-600 mt-0.5"></i>
                                    </div>
                                    <div className="ml-3">
                                        <p className="text-amber-800 text-sm">
                                            <strong>Note:</strong> Email ID is used to know the reporter of this bug.
                                            Submitting your email ID will not add you as a user or give you access to portal data.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-slate-200">
                                <button
                                    type="submit"
                                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                >
                                    <i className="fas fa-save mr-2"></i>
                                    Save Incident
                                </button>
                                <button
                                    type="reset"
                                    className="flex-1 sm:flex-none bg-slate-100 text-slate-700 font-semibold py-3 px-6 rounded-lg hover:bg-slate-200 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
                                >
                                    <i className="fas fa-times mr-2"></i>
                                    Cancel
                                </button>
                            </div>

                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                                <div className="space-y-2">
                                    <p className="text-blue-800 font-medium">We value your input!</p>
                                    <p className="text-blue-700 text-sm">Your feedback plays a vital role in helping us improve our website, services, and overall user experience.</p>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>


            <Footer />
        </div>
    );
}


export default FormValidationPage;
