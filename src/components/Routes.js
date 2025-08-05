import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
// import Layout from './components/Layout';
// import LoginPage from './components/LoginPage';
// import RegisterPage from './components/RegisterPage';
// import DashboardPage from './components/DashboardPage';
// import Menu1Component from './components/Menu1Component';
// import Menu2Component from './components/Menu2Component';
// import Menu3Component from './components/Menu3Component';
// import Menu4Component from './components/Menu4Component';
// import Menu5Component from './components/Menu5Component';

import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from '../pages/Dashboard';
import Sidebar from '../pages/Sidebar';
import GetVoter from '../pages/GetVoter';
import Profile from '../pages/Profile';
import Help from '../pages/Help';
import Error_page from '../pages/404_error';
import GetVoterPay from '../pages/GetVoterPay';
import Payment from '../pages/Payment';
import UserGrid from '../pages/UserGrid';

// Layout component with the sidebar
const Layout = ({ children }) => (
    <div>
      {/* Include your sidebar here */}
      <Sidebar />
      {/* Main content area */}
      <div>{children}</div>
    </div>
  );
  
const App = () => {
  return (
    <Router>
      <Switch>
        <Route path="/Login" component={Login} />
        <Route path="/register" component={Register} />
        <Route path="/dashboard" render={() => <Layout><Dashboard /></Layout>} />
        {/* <Route path="/dashboard/menu1" render={() => <Layout><Menu1Component /></Layout>} />
        <Route path="/dashboard/menu2" render={() => <Layout><Menu2Component /></Layout>} />
        <Route path="/dashboard/menu3" render={() => <Layout><Menu3Component /></Layout>} />
        <Route path="/dashboard/menu4" render={() => <Layout><Menu4Component /></Layout>} />
        <Route path="/dashboard/menu5" render={() => <Layout><Menu5Component /></Layout>} /> */}
      </Switch>
    </Router>
  );
};

export default App;
