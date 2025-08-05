import { BrowserRouter, Route, Router, Routes } from 'react-router-dom';
import './App.css';
import Landingpage from './pages/Landingpage';
import Landingpageabout from './pages/Landingpageabout';
import Landingpagecontact from './pages/Landingpagecontact';
//import Usermanual from './pages/Usermanual';
import Login from './pages/Login';
import Forgotpassword from './pages/Forgotpassword';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Sidebar from './pages/Sidebar';
import GetVoter from './pages/GetVoter';
import Profile from './pages/Profile';
import Changepassword from './pages/Change_password';
import Help from './pages/Help';
import Error_page from './pages/404_error';


import Adminsidebar from './components/Adminsidebar';
import Adminlogin from './pages/Adminlogin';
import Adminlogin2 from './pages/Adminlogin2';
import Admindashboard from './pages/Admindashboard';
import Adminreport from './pages/Adminreport';
import Adminprofile from './pages/Adminprofile';


import GetVoterPay1951 from './pages/GetVoterPay1951';
import GetVoterPay1957 from './pages/GetVoterPay1957';
import GetVoterPay1971 from './pages/GetVoterPay1971';
import GetVoterPay2008 from './pages/GetVoterPay2008';
import Payment from './pages/Payment';
import UserGrid from './pages/UserGrid';
import Report_choose from './pages/Report_choose';
import ReportTemplate_1951_urdu from './pages/ReportTemplate_1951_urdu';
import ReportTemplate_1951 from './pages/ReportTemplate_1951';
import ReportTemplate_1951_combine from './pages/ReportTemplate_1951_combine';
//import ReportTemplate_1951_urdu_english from './pages/ReportTemplate_1951_urdu_english';
//import ReportTemplate_1951_urdu_english_table from './pages/ReportTemplate_1951_urdu_english_table';
import ReportTemplate_1957_urdu from './pages/ReportTemplate_1957_urdu';
import ReportTemplate_1957 from './pages/ReportTemplate_1957';
import ReportTemplate_1971_urdu from './pages/ReportTemplate_1971_urdu';
import ReportTemplate_1971 from './pages/ReportTemplate_1971';
import ReportTemplate_2008_urdu from './pages/ReportTemplate_2008_urdu';
import ReportTemplate_2008 from './pages/ReportTemplate_2008';
import Paymentsuccess1951 from './pages/Paymentsuccess1951';
import Paymentsuccess1957 from './pages/Paymentsuccess1957';
import Paymentsuccess1971 from './pages/Paymentsuccess1971';
import Paymentsuccess2008 from './pages/Paymentsuccess2008';
import Adminpassword from './pages/Adminpassword';



function App() {
  return (

    <div className="App">



      <BrowserRouter>
        <Routes>

          <Route element={<Landingpage />} index />
          <Route element={<Landingpageabout />} path='/Landingpageabout' />
          <Route element={<Landingpagecontact />} path='/Landingpagecontact' />
        {/* //  <Route element={<Usermanual />} path='/Usermanual' /> */}
          <Route element={<Register />} path='/register' />
          <Route element={<Login />} path='/login' />
          <Route element={<Forgotpassword />} path='/Forgotpassword' />

          {/* Dashboard routes  */}
          <Route element={<Sidebar />} path='/' >
            <Route element={<Dashboard />} path='/dashboard' />
            <Route element={<GetVoter />} path='get-voter-id' />
            <Route element={<GetVoterPay1951 />} path='get-voter-id/GetVoterPay1951' />
            <Route element={<GetVoterPay1957 />} path='get-voter-id/GetVoterPay1957' />
            <Route element={<GetVoterPay1971 />} path='get-voter-id/GetVoterPay1971' />
            <Route element={<GetVoterPay2008 />} path='get-voter-id/GetVoterPay2008' />
            <Route element={<Profile />} path='profile' />
            <Route element={<Changepassword />} path='Change_password' />
            <Route element={<Help />} path='help' />
          </Route>

          {/* Admin pannel  */}
          <Route element={<Adminsidebar />} path='/' >
          <Route element={<Admindashboard />} path='/Admindashboard' />
          <Route element={<Adminreport />} path='/Adminreport' />
          <Route element={<Adminprofile />} path='/Adminprofile' />
          {/* <Route element={<Admindashboard />} path='/Admindashboard' /> */}
          </Route>

          <Route element={<Adminpassword />} path='/Adminpassword' />

          {/* external pages  */}
          <Route element={<ReportTemplate_1951_urdu />} path='/ReportTemplate_1951_urdu' />
          <Route element={<ReportTemplate_1951 />} path='/ReportTemplate_1951' />
          <Route element={<ReportTemplate_1951_combine />} path='/ReportTemplate_1951_combine' />
          {/* <Route element={<ReportTemplate_1951_urdu_english />} path='/ReportTemplate_1951_urdu_english' /> */}
          {/* <Route element={<ReportTemplate_1951_urdu_english_table />} path='/ReportTemplate_1951_urdu_english_table' /> */}
          <Route element={<ReportTemplate_1957_urdu />} path='/ReportTemplate_1957_urdu' />
          <Route element={<ReportTemplate_1957 />} path='/ReportTemplate_1957' />
          <Route element={<ReportTemplate_1971_urdu />} path='/ReportTemplate_1971_urdu' />
          <Route element={<ReportTemplate_1971 />} path='/ReportTemplate_1971' />
          <Route element={<ReportTemplate_2008_urdu />} path='/ReportTemplate_2008_urdu' />
          <Route element={<ReportTemplate_2008 />} path='/ReportTemplate_2008' />
          


          <Route element={<Payment />} path='payment' />
          <Route element={<Paymentsuccess1951 />} path='/get-voter-id/GetVoterPay1951/Report_choose/Paymentsuccess' />
          <Route element={<Paymentsuccess1957 />} path='/get-voter-id/GetVoterPay1957/Report_choose/Paymentsuccess' />
          <Route element={<Paymentsuccess1971 />} path='/get-voter-id/GetVoterPay1971/Report_choose/Paymentsuccess' />
          <Route element={<Paymentsuccess2008 />} path='/get-voter-id/GetVoterPay2008/Report_choose/Paymentsuccess' />
          <Route element={<Report_choose />} path='/get-voter-id/GetVoterPay1951/Report_choose' />
          <Route element={<Report_choose />} path='/get-voter-id/GetVoterPay1957/Report_choose' />
          <Route element={<Report_choose />} path='/get-voter-id/GetVoterPay1971/Report_choose' />
          <Route element={<Report_choose />} path='/get-voter-id/GetVoterPay2008/Report_choose' />
          <Route element={<UserGrid />} path='/grid' />
          <Route element={<Adminlogin />} path='/Adminlogin' />
          <Route element={<Adminlogin2 />} path='/Adminlogin2' />
          <Route path='*' element={<Error_page />} />
        </Routes>
      </BrowserRouter>



    </div>
  );
}

export default App;