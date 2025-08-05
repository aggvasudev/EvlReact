import { useNavigate } from "react-router-dom";
// import CopyRight from "../components/CopyRight";
// import TopBar from "../components/TopBar";
// import logo from "../assets/Images/logo.png";
// import LogoutIcon from "../assets/Icons/Logout";
// import BackComp from "../components/BackComp";

const Login = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-[#f7f7f7] min-h-[100vh] flex flex-col">
      {/* <TopBar /> */}
      <div className="flex-1 flex flex-col">
        {/* <BackComp /> */}
        <div className="flex-1 flex justify-center items-center mt-4">
          <div className="max-w-2xl w-full px-3 sm:px-5">
          <div className="" onClick={() => navigate("/")}>
            {/* <img
              src={logo}
              alt="chief electrol officer"
              className="h-full w-full"
            /> */}
          </div>
            <div className="bg-white w-full flex justify-center flex-col items-center py-14 px-10 mt-5">
              <div className="bg-grey_49 rounded-full border-primary border-[5px] h-[100px] w-[100px] flex justify-center items-center">
                {/* <LogoutIcon /> */}
              </div>
              <p className="sm:text-[24px] text-[20px] font-medium leading-normal sm:leading-8 text-tertiary mt-6 text-center">
                You have been logged out Successfully !
              </p>
              <p className="sm:text-base text-sm font-normal leading-normal sm:leading-5 text-[#030303b3] mt-3 text-center">
                Thank you for usign chief electoral portal, Jammu & Kashmir
              </p>
              <button
                className="mt-8 h-[48px] bg-primary w-[200px] rounded-md text-white font-bold text-base leading-5"
                onClick={() => navigate("/")}
              >
                Sign in
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-12">
        {/* <CopyRight bg="black" /> */}
      </div>
    </div>
  );
};

export default Login;
