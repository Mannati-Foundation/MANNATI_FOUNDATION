import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";

/* Common */
import Navbar from "./common/navbar";
import Footer from "./common/footer";

/* Main Pages */
import Home from "./pages/Home";
import About from "./pages/About";
import Ourwork from "./pages/Ourwork";
import Getinvolved from "./pages/Getinvolved";
import Contact from "./pages/contact";
import Campaigns from "./pages/campaigns";
import Terms from "./pages/terms_&_conditions";
import PrivacyPolicy from "./pages/Privacy_Policy";
import Login from "./pages/Login";
import VolunteerForm from "./pages/VolunteerForm";
import DonationForm from "./pages/DonationForm";

/* About Us */
import History from "./About_Us/history_of_MF";
import Legal from "./About_Us/legal_registration";
import Mission from "./About_Us/mission";
import Vision from "./About_Us/our_vision";
import People from "./About_Us/people_behind";


/* Campaigns */
import SaveEnv from "./Campaigns/save_enviornment";

/* Get Involved */
import Donate from "./Get_Involved/donate";
import Fundraising from "./Get_Involved/fundraising_campaing";
import Partnership from "./Get_Involved/partnership";
import Volunteer from "./Get_Involved/volunteer";

/* Our Work */
import Animal from "./Our_Work/animal_welfare";
import Civic from "./Our_Work/Civic_Issues";
import Education from "./Our_Work/education_&_literacy";
import Environment from "./Our_Work/environment_&_forests";
import Health from "./Our_Work/health_&_family_welfare";

/* Admin Dashboard */
import DashboardLayout from "./dashboard/DashboardLayout";
import { DashboardHome } from "./dashboard";
import PrivateRoute from "./common/PrivateRoute";
import ManageGallery from "./dashboard/pages/ManageGallery";
import ManageVolunteers from "./dashboard/pages/ManageVolunteers";
import ManageDonations from "./dashboard/pages/ManageDonations";
import AdminMessages from "./dashboard/pages/AdminMessages";

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminRoute && <Navbar />}

      <Routes>
        {/* Website Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/ourwork" element={<Ourwork />} />
        <Route path="/getinvolved" element={<Getinvolved />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/campaigns" element={<Campaigns />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/login" element={<Login />} />
        <Route path="/volunteer-apply" element={<VolunteerForm />} />
        <Route path="/donate-now" element={<DonationForm />} />

        {/* About Sub Pages */}
        <Route path="/about/history" element={<History />} />
        <Route path="/about/legal" element={<Legal />} />
        <Route path="/about/mission" element={<Mission />} />
        <Route path="/about/vision" element={<Vision />} />
        <Route path="/about/people" element={<People />} />
        

        {/* Campaign Sub Pages */}
        <Route path="/campaigns/save-environment" element={<SaveEnv />} />

        {/* Get Involved */}
        <Route path="/getinvolved/donate" element={<Donate />} />
        <Route path="/getinvolved/fundraising" element={<Fundraising />} />
        <Route path="/getinvolved/partnership" element={<Partnership />} />
        <Route path="/getinvolved/volunteer" element={<Volunteer />} />

        {/* Our Work */}
        <Route path="/ourwork/animal-welfare" element={<Animal />} />
        <Route path="/ourwork/civic-issues" element={<Civic />} />
        <Route path="/ourwork/education" element={<Education />} />
        <Route path="/ourwork/environment" element={<Environment />} />
        <Route path="/ourwork/health-family" element={<Health />} />

        {/* 🔐 ADMIN DASHBOARD */}
        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <DashboardLayout>
                <DashboardHome />
              </DashboardLayout>
            </PrivateRoute>
          }
        />

        {/* 📸 GALLERY MANAGER */}
        <Route
          path="/admin/gallery"
          element={
            <PrivateRoute>
              <DashboardLayout>
                <ManageGallery />
              </DashboardLayout>
            </PrivateRoute>
          }
        />

        {/* 🙋 VOLUNTEER MANAGER */}
        <Route
          path="/admin/team"
          element={
            <PrivateRoute>
              <DashboardLayout>
                <ManageVolunteers />
              </DashboardLayout>
            </PrivateRoute>
          }
        />

        {/* 💰 DONATION MANAGER */}
        <Route
          path="/admin/donations"
          element={
            <PrivateRoute>
              <DashboardLayout>
                <ManageDonations />
              </DashboardLayout>
            </PrivateRoute>
          }
        />

        {/* 📩 ADMIN MESSAGES */}
<Route
  path="/admin/messages"
  element={
    <PrivateRoute>
      <DashboardLayout>
        <AdminMessages />
      </DashboardLayout>
    </PrivateRoute>
  }
/>

      </Routes>

      {!isAdminRoute && <Footer />}
    </>
  );
}

export default App;
