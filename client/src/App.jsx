import React ,{useEffect} from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import SignIn from './pages/login/SignIn';
import SignUp from './pages/login/SignUp';
import Forgot from './pages/login/Forgot';
import Footer from './components/Footer';
import Header from './components/Header';
import IPOHomePage from './pages/IPOHomePage';
import Loader from './components/Loader'; // Optional
import Home from './components/Home/Home';
import Community from './pages/Community';
import Products from './pages/Products';
import Careers from './pages/Careers';
import PageLoader from './components/PageLoader';
import UpcomingIpoCard from './pages/UpcomingIpoCard';
import AdminDashboard from './components/admin/AdminDashboard';
import AdminLayout from './components/admin/layouts/AdminLayout';
import RequireAuth from './routes/RequireAuth';
import GoogleAuthSuccess from './pages/login/GoogleAuthSuccess';
import ManageIpo from './components/admin/ManageIpo';
import EditIpoForm from './components/admin/EditIpoForm';
import SharkInvestors from './pages/SharkInvestors';
import AllBrokers from './pages/AllBrokers';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import CreateIpoForm from './components/admin/CreateIpoForm';
const Layout = () => {
  const location = useLocation();

  // Paths that should NOT show Header/Footer
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="font-poppins min-h-screen flex flex-col justify-between relative">
      {!isAdminRoute && <Header />}
      <PageLoader />
      <main className="flex-grow relative">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/auth/google/success" element={<GoogleAuthSuccess />} />
          <Route path="/forgot-password" element={<Forgot />} />
          <Route path="/community" element={<Community />} />
          <Route path="/ipo" element={<IPOHomePage />} />
          <Route path="/products" element={<Products />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/upcomingipo" element={<UpcomingIpoCard />} />
         <Route path='/investors' element={<SharkInvestors/>}/>
         <Route path='/aboutus' element={<AboutUs/>}/>
         <Route path ='/contactus' element={<ContactUs/>}/>
         <Route path='/brokers'element={<AllBrokers/>}/>
          <Route path="/admin" element={<RequireAuth />}>
       <Route path="" element={<AdminLayout />}>
      <Route path="dashboard" element={<AdminDashboard />} />
      <Route path="manage-ipo" element={<ManageIpo/>}/>
      <Route path="edit-ipo/:id" element={<EditIpoForm/>} />
      <Route path="ipo-subscription" element={<CreateIpoForm/>} />

      {/* Add other nested admin routes here */}
    </Route>
  </Route>
          
         
        </Routes>
      </main>
      {!isAdminRoute && <Footer />}
    </div>
  );
};

function App() {
  

  useEffect(() => {
    AOS.refresh(); // refresh animations on route change
  }, [location.pathname]);

  useEffect(() => {
    AOS.init({
      duration: 800, // animation duration in ms
      once: true,     // only animate once per scroll
    });
  }, []);
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;
