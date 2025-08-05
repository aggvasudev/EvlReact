import {
  BrowserRouter,
  Navigate,
  Route,
  Router,
  Routes,
  useLocation,
} from "react-router-dom";
import React, { useEffect } from "react";
import "./App.css";
import Landingpage from "./pages/Landingpage";
import Landingpageabout from "./pages/Landingpageabout";
import Landingpagecontact from "./pages/Landingpagecontact";
// import Usermanual from './pages/Usermanual';
import Login from "./pages/Login";
import Forgotpassword from "./pages/Forgotpassword";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Sidebar from "./pages/Sidebar";
import GetVoter from "./pages/GetVoter";
import Profile from "./pages/Profile";
import Changepassword from "./pages/Change_password";
import Help from "./pages/Help";
import Error_page from "./pages/404_error";
// import PDF_download from './pages/sample.pdf';

import Adminsidebar from "./components/Adminsidebar";
import Adminlogin from "./pages/Adminlogin";
import Adminlogin2 from "./pages/Adminlogin2";
import Admindashboard from "./pages/Admindashboard";
import Adminreport from "./pages/Adminreport";
import Adminregistereduser from "./pages/Adminregistereduser";
import AdminChangePassword from "./pages/AdminChangePassword";

import GetVoterPay1951 from "./pages/GetVoterPay1951";
import GetVoterPay1957 from "./pages/GetVoterPay1957";
import GetVoterPay1971 from "./pages/GetVoterPay1971";
import GetVoterPay2008 from "./pages/GetVoterPay2008";
import Payment from "./pages/Payment";
import UserGrid from "./pages/UserGrid";
import Report_choose from "./pages/Report_choose";
import ReportTemplate_1951_urdu from "./pages/ReportTemplate_1951_urdu";
import ReportTemplate_1951 from "./pages/ReportTemplate_1951";
import ReportTemplate_1951_combine from "./pages/ReportTemplate_1951_combine";
// import ReportTemplate_1951_urdu_english from './pages/ReportTemplate_1951_urdu_english';
// import ReportTemplate_1951_urdu_english_table from './pages/ReportTemplate_1951_urdu_english_table';
import ReportTemplate_1957_urdu from "./pages/ReportTemplate_1957_urdu";
import ReportTemplate_1957 from "./pages/ReportTemplate_1957";
import ReportTemplate_1971_urdu from "./pages/ReportTemplate_1971_urdu";
import ReportTemplate_1971 from "./pages/ReportTemplate_1971";
import ReportTemplate_2008_urdu from "./pages/ReportTemplate_2008_urdu";
import ReportTemplate_2008 from "./pages/ReportTemplate_2008";
import Paymentsuccess1951 from "./pages/Paymentsuccess1951";
import FormValidationPage from "./pages/FormValidationPage";
// import Paymentsuccess1957 from './pages/Paymentsuccess1957';
// import Paymentsuccess1971 from './pages/Paymentsuccess1971';
// import Paymentsuccess2008 from './pages/Paymentsuccess2008';
import Adminpassword from "./pages/Adminpassword";
import AdminLayout from "./pages/AdminLayout";
import ProtectedRoute from "./utils/ProtectedRoute";
import AdminProtect from "./utils/AdminProtect";
import useInactivity from "./utils/useInactivity";
import PaymentRecieved from "./pages/PaymentRecieved";
import Report_choose_1957 from "./pages/Report_choose_1957";
import Paymentsuccess1957 from "./pages/Paymentsuccess1957";
import Report_choose_1971 from "./pages/Report_choose_1971";
import Report_choose_2008 from "./pages/Report_choose_2008";
import Thankyou from "./pages/Thankyou";
import AdminSignIn from "./pages/AdminSignIn";
import { LoadingProvider } from "./contexts/LoadingContext";
import FormValidationPageLogin from "./pages/FormValidationPageLogin";
// import Paymentsuccess1971 from './pages/Paymentsuccess1971';

function App() {
  const currentPath = window.location.pathname;
  console.log("currentPath : ", currentPath);

  const token = sessionStorage.getItem("token");

  const handleInactivity = () => {
    console.log("User is inactive. Redirecting to login...");
    sessionStorage.clear();
    window.location.href = "/evl/";
  };

  useInactivity(600000, handleInactivity);

  return (
    <LoadingProvider>
      <div className="App">
        <BrowserRouter>
          <Routes>
            {/* Redirect from /evl/ to /evl */}
            <Route path="/" element={<Landingpage />} />
            {/* Handle /evl */}
            <Route path="/evl" element={<Landingpage />} />
            {/* Dashboard routes  */}
            <Route element={<ProtectedRoute isProtected={true} />}>
              <Route element={<AdminLayout />} path="/">
                <Route element={<Dashboard />} path="/evl/dashboard" />
                <Route element={<GetVoter />} path="/evl/get-voter-id" />
                <Route
                  element={<GetVoterPay1951 />}
                  path="/evl/get-voter-id/GetVoterPay1951"
                />
                <Route
                  element={<GetVoterPay1957 />}
                  path="/evl/get-voter-id/GetVoterPay1957"
                />
                <Route
                  element={<GetVoterPay1971 />}
                  path="/evl/get-voter-id/GetVoterPay1971"
                />
                <Route
                  element={<GetVoterPay2008 />}
                  path="/evl/get-voter-id/GetVoterPay2008"
                />
                <Route element={<Profile />} path="/evl/profile" />
                <Route
                  element={<Report_choose />}
                  path="/evl/get-voter-id/Report_choose"
                />
                <Route
                  element={<Report_choose_1957 />}
                  path="/evl/get-voter-id/Report_choose_1957"
                />
                <Route
                  element={<Report_choose_1971 />}
                  path="/evl/get-voter-id/Report_choose_1971"
                />
                <Route
                  element={<Report_choose_2008 />}
                  path="/evl/get-voter-id/Report_choose_2008"
                />
                <Route element={<Changepassword />} path="Change_password" />
                <Route element={<FormValidationPageLogin />} path="/evl/FormValidationPageLogin"/>
                <Route element={<Help />} path="help" />
              </Route>

              {/* external pages  */}
              <Route
                element={<ReportTemplate_1951_urdu />}
                path="/evl/ReportTemplate_1951_urdu"
              />
              <Route
                element={<ReportTemplate_1951 />}
                path="/evl/ReportTemplate_1951"
              />

              <Route
                element={<ReportTemplate_1957_urdu />}
                path="/evl/ReportTemplate_1957_urdu"
              />
              <Route
                element={<ReportTemplate_1957 />}
                path="/evl/ReportTemplate_1957"
              />
              <Route
                element={<ReportTemplate_1971_urdu />}
                path="/evl/ReportTemplate_1971_urdu"
              />
              <Route
                element={<ReportTemplate_1971 />}
                path="/evl/ReportTemplate_1971"
              />
              <Route
                element={<ReportTemplate_2008_urdu />}
                path="/evl/ReportTemplate_2008_urdu"
              />
              <Route
                element={<ReportTemplate_2008 />}
                path="/evl/ReportTemplate_2008"
              />

              <Route element={<Payment />} path="/evl/payment" />
              <Route
                element={<Paymentsuccess1951 />}
                path="/evl/get-voter-id/Report_choose/Paymentsuccess"
              />
              <Route
                element={<Paymentsuccess1957 />}
                path="/evl/get-voter-id/Report_choose/Paymentsuccess1957"
              />
              <Route element={<UserGrid />} path="/grid" />
              <Route element={<Login />} path="/login" />
              {/* <Route path='*' element={<Error_page />} /> */}
            </Route>
            <Route
              element={<ReportTemplate_1951_combine />}
              path="/evl/ReportTemplate_1951_combine"
            />
            {/* without login  */}
            <Route element={<Landingpage />} path="/evl" />
            <Route
              element={<Landingpageabout />}
              path="/evl/Landingpageabout"
            />
            <Route element={<AdminSignIn />} path="/evl/adminRegister" />
            <Route
              element={<Landingpagecontact />}
              path="/Landingpagecontact"
            />
            {/* <Route element={<Usermanual />} path='/Usermanual' /> */}
            <Route element={<Register />} path="/register" />
            <Route element={<Login />} path="/login" />
            <Route element={<Forgotpassword />} path="/Forgotpassword" />
            <Route
              path="/evl/FormValidationPage"
              element={<FormValidationPage />}
            />
            <Route element={<Thankyou />} path="/evl/Thankyou" />
            Go to Feedback
            {/* Admin pannel  */}
            {/* <Route element={<Adminsidebar />} path='/' >
              <Route element={<Admindashboard />} path='/Admindashboard' />
              <Route element={<Adminreport />} path='/Adminreport' />
              <Route element={<AdminChangePassword />} path='/AdminChangePassword' />
              <Route element={<Adminregistereduser />} path='/Adminregistereduser' />
            </Route> */}
            <Route element={<Adminpassword />} path="/Adminpassword" />
            <Route element={<Adminpassword />} path="/Adminpassword" />
            <Route element={<UserGrid />} path="/grid" />
            <Route element={<Adminlogin />} path="Adminlogin" />
            <Route element={<Adminlogin2 />} path="/evl/Adminlogin2" />
            {/* //    <Route path='/' element={<Error_page />} /> */}
            {/* <Route path='/usermanual' element={<PDF_download />} /> */}
            <Route element={<AdminProtect isProtectedAdmin={true} />}>
              <Route element={<Adminsidebar />} path="/">
                <Route
                  element={<Admindashboard />}
                  path="/evl/Admindashboard"
                />
                <Route element={<Adminreport />} path="/evl/Adminreport" />
                {/* <Route element={<Adminlogin2 />} path='Adminlogin2' /> */}
                <Route
                  element={<AdminChangePassword />}
                  path="/evl/AdminChangePassword"
                />
                <Route
                  element={<PaymentRecieved />}
                  path="/evl/Paymenthistory"
                />
                <Route
                  element={<Adminregistereduser />}
                  path="/evl/Adminregistereduser"
                />
              </Route>
            </Route>
            {/* <Route element={<Landingpage />} path='/' >
              <Route element={<Landingpage />} path='/evl/dashboard' />
              <Route element={<Landingpage />} path='/evl/get-voter-id' />
              <Route element={<Landingpage />} path='/evl/get-voter-id/GetVoterPay1951' />
              <Route element={<Landingpage />} path='get-voter-id/GetVoterPay1957' />
              <Route element={<Landingpage />} path='get-voter-id/GetVoterPay1971' />
              <Route element={<Landingpage />} path='get-voter-id/GetVoterPay2008' />
              <Route element={<Landingpage />} path='/evl/profile' />
              <Route element={<Landingpage />} path='/evl/get-voter-id/Report_choose' />
              <Route element={<Landingpage />} path='help' />
            </Route>  */}
          </Routes>
        </BrowserRouter>
      </div>
    </LoadingProvider>
  );
}

export default App;
