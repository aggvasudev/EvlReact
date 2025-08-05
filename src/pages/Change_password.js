import Footer from "../components/Footer"

function Changepassword() {

  
    
  var email;
  var full_name;


  full_name= sessionStorage.getItem("firstName")
  email= sessionStorage.getItem("emailId");
  return (

    <div className="pt-4 sm:ml-64 h-screen">
      <div className="bg-white max-w-2xl shadow overflow-hidden sm:rounded-lg contents">

        <div className="pb-4 rounded bg-gray-50 ">
          <p className="text-4xl text-black">
            Chief Electoral Officer J&K
          </p>
          <p className="text-lg reporttemplate_1951 mt-3">چیف الیکٹورل آفیسر، جموں و کشمیر</p>
        </div>

        <div className="py-2 my-2 flex flex-col md:flex-row gap-3 text-clip md:gap-0 justify-between rounded bg-gradient-to-r from-[#354DD8] via-[#1D309C] to-[#374CC8] px-6">
          <p className="text-xl text-white">Change Password here</p>


          <p className="text-xl text-white">Name- <span> {full_name || "N/A"}</span> </p>
        </div>
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Change Password
          </h3>
          {/* <p className="text-center font-light text-sm">
              Enter your details to continue
            </p> */}
          <div className="flex lg:px-16 md:my-4">
            <hr className="w-full m-auto border-t-2 border-gray-300" />
            <p className=" w-full">Enter your details to continue</p>
            <hr className="w-full m-auto border-t-2 border-gray-300" />
          </div>
          <div className="pb-10 lg:px-16 max-w-3xl mx-auto">

            {/* enter the mobile  */}
            <div className="w-full max-w-md mx-auto mb-3">
              <div className="flex flex-col justify-center">
                {/* <p className='text-left'>Password</p> */}
                <input
                  type="text"
                  placeholder="Enter your Mobile/Email ID"
                  className="px-2 w-full border rounded py-2 text-gray-700 focus:outline-blue-900 border-orange-200"
                />
              </div>
            </div>

            {/* otp input field  */}
            <div className="w-full gap-x-3 flex max-w-md mx-auto mb-3">
              <div className="w-1/3">
                <input
                  type="text"
                  placeholder="Enter OTP"
                  className="px-2 w-full border rounded py-2 text-gray-700 focus:outline-blue-900 border-orange-200" />
              </div>
              <div className="w-2/3">
                <button className="relative border hover:border-sky-600 duration-500 group cursor-pointer text-sky-50  overflow-hidden h-10 w-full rounded-md bg-green-600 p-2 flex justify-center items-center font-bold ">
                  <p className="z-10">Generate OTP</p>
                </button>
              </div>
            </div>

            {/* new password  */}
            <div className="w-full max-w-md mx-auto mb-3">
              <div className="flex flex-col justify-center">
                {/* <p className='text-left'>Password</p> */}
                <input
                  type="text"
                  placeholder="Enter password here"
                  className="px-2 w-full border rounded py-2 text-gray-700 focus:outline-blue-900 border-orange-200"
                />
              </div>
            </div>

            {/* confirm password  */}
            <div className="w-full max-w-md mx-auto mb-3">
              <div className="flex flex-col justify-center">
                <input
                  type="password"
                  placeholder="Confirm password"
                  className="px-2 w-full border rounded py-2 text-gray-700 focus:outline-blue-900 border-orange-200"
                />
              </div>
            </div>

            <div className="w-full max-w-md mb-2 mx-auto justify-center flex flex-col lg:flex-row mt-4">
              <button className="relative border hover:border-sky-600 duration-500 group cursor-pointer text-sky-50  overflow-hidden h-10 w-full rounded-md bg-hov-orange p-2 flex justify-center items-center font-bold ">
                <p className="z-10">Reset Password</p>
              </button>
            </div>


          </div>
          {/* <p className="mt-1 max-w-2xl text-md text-gray-500">
                Details and informations about user.
            </p> */}
        </div>

      </div>

      <Footer />
    </div>
  )
}
export default Changepassword