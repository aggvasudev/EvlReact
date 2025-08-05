import Footer from "../components/Footer"

function Profile() {
    var id;
    var mobileNumber;
    var email;
    var full_name;


    id= sessionStorage.getItem("id");
    full_name= sessionStorage.getItem("firstName")
    email= sessionStorage.getItem("emailId");
    mobileNumber=  sessionStorage.getItem("mobileNumber")
  return (
    
    <div className="pt-4 sm:ml-64 h-screen">
    <div className="p-4 relative border-2 border-gray-200 rounded-lg">

     <div className="pb-4 rounded bg-gray-50 ">                   
                <p className="text-center font-medium">मुख्य निर्वाचन अधिकारी, जम्मू एवं कश्मीर</p>
                    <p className="text-2xl text-black">
                        Chief Electoral Officer J&K
                    </p>
                    <p className="text-lg reporttemplate_1951 mt-3">چیف الیکٹورل آفیسر، جموں و کشمیر</p>
                </div>

             <div className="py-2 my-2 flex flex-col md:flex-row gap-3 text-clip md:gap-0 justify-between rounded bg-gradient-to-r from-[#354DD8] via-[#1D309C] to-[#374CC8] px-6">
                <p className="text-xl text-white">Details and informations about user.</p>
                <p className="text-xl text-white">Registration ID- <span> {full_name || "N/A"}</span> </p>
             </div>
        <div className="px-4 py-5 sm:px-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
                User Profile
            </h3>
            {/* <p className="mt-1 max-w-2xl text-md text-gray-500">
                Details and informations about user.
            </p> */}
        </div>
        <div className="border-t border-gray-200">
            <dl>
                <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                    <dt className="text-md font-medium text-gray-500">
                        Full Name
                    </dt>
                    <dd className="mt-1 text-md text-gray-900 sm:mt-0 sm:col-span-2">
                    {full_name || "N/A"}
                    </dd>
                </div>

                <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                    <dt className="text-md font-medium text-gray-500">
                        Mobile Number
                    </dt>
                    <dd className="mt-1 text-md text-gray-900 sm:mt-0 sm:col-span-2">
                    {mobileNumber || "N/A"}
                    </dd>
                </div>
                <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                    <dt className="text-md font-medium text-gray-500">
                        Email address
                    </dt>
                    <dd className="mt-1 text-md text-gray-900 sm:mt-0 sm:col-span-2">
                    {email || "N/A"}
                    </dd>
                </div>
                {/* <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                    <dt className="text-md font-medium text-gray-500">
                        Last Name
                    </dt>
                    <dd className="mt-1 text-md text-gray-900 sm:mt-0 sm:col-span-2">
                        React JS
                    </dd>
                </div> */}

                <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                    <dt className="text-md font-medium text-gray-500">
                        About
                    </dt>
                    <dd className="mt-1 text-md text-gray-900 sm:mt-0 sm:col-span-2">
                        To get social media testimonials like these, keep your customers engaged with your social media
                        accounts by posting regularly yourself
                    </dd>
                </div>
            </dl>
        </div>
    </div>

    <Footer />
</div>
  )
}
export default Profile