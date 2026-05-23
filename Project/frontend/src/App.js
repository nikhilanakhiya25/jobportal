import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

/* ================= COMPONENTS ================= */
import LinkedInCallback from "./components/LinkedInCallback";
import Login from "./components/Login";
import Register from "./components/Register";
import Home from "./components/Home";
import ExploreJobs from "./components/ExploreJobs";
import JobDetails from "./components/JobDetails";
import CompanyDetails from "./components/CompanyDetails";
import About from "./components/About";
import ContactUs from "./components/ContactUs";
import ProtectedRoutes from "./components/ProtectedRoutes";
import CompanyList from "./components/CompanyList";

/* ================= LAYOUTS ================= */
import MainLayout from "./layout/MainLayout";
import PublicLayout from "./layout/PublicLayout";
import RecruiterLayout from "./layout/RecruiterLayout";
import JobSeekerLayout from "./layout/JobSeekerLayout";

/* ================= RECRUITER ================= */
import RecruiterRoute from "./components/recruiter/RecruiterRoute";
import RecruiterDashboard from "./components/recruiter/RecruiterDashboard";
import CompanyProfile from "./components/recruiter/CompanyProfile";
import RecruiterManageJobs from "./components/recruiter/RecruiterManageJobs";
import RecruiterPostJob from "./components/recruiter/RecruiterPostJob";
import RecruiterApplicants from "./components/recruiter/RecruiterApplicants";
import RecruiterAnalytics from "./components/recruiter/RecruiterAnalytics";

/* ================= JOB SEEKER ================= */
import JobSeekerRoute from "./components/jobseeker/JobSeekerRoute";
import JobSeekerDashboard from "./components/jobseeker/JobSeekerDashboard";
import JobSeekerApplications from "./components/jobseeker/JobSeekerApplications";
import JobSeekerWishlist from "./components/jobseeker/JobSeekerWishlist";
import JobList from "./components/JobList";
import UserProfile from "./components/UserProfile";

/* ================= ADMIN ================= */
import AdminRoute from "./components/AdminRoute";
import AdminLayout from "./layout/AdminLayout";
import AdminDashboard from "./components/admin/AdminDashboard";
import PostJob from "./components/admin/PostJob.js";
import ManageJobs from "./components/admin/ManageJobs";
import ManageUsers from "./components/admin/ManageUsers";
import ViewApplicants from "./components/admin/ViewApplicants";
import ActivityLogs from "./components/admin/ActivityLogs";
import Analytics from "./components/admin/Analytics";

/* ================= CONTEXT ================= */
import {
  AuthProvider
} from "./context/AuthContext";
import {
  ThemeProvider
} from "./context/ThemeContext";
import {
  JobSearchProvider
} from "./context/JobSearchContext";

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <Router>
          <JobSearchProvider>
            <Routes>

            {/* ===================================================== */}
            {/* =================== PUBLIC ROUTES =================== */}
            {/* ===================================================== */}

            <Route path="/" element={<Home />} />

            <Route path="/jobs" element={
              <PublicLayout>
                <ExploreJobs />
              </PublicLayout>
            } />

            <Route path="/jobs/:id" element={
              <PublicLayout>
                <JobDetails />
              </PublicLayout>
            } />

            <Route path="/find-jobs" element={
              <PublicLayout>
                <JobList />
              </PublicLayout>
            } />

            <Route path="/login" element={
              <PublicLayout>
                <Login />
              </PublicLayout>
            } />

            <Route path="/register" element={
              <PublicLayout>
                <Register />
              </PublicLayout>
            } />

            <Route path="/about" element={
              <PublicLayout>
                <About />
              </PublicLayout>
            } />

            <Route path="/contact" element={
              <PublicLayout>
                <ContactUs />
              </PublicLayout>
            } />

            <Route path="/companies" element={
              <PublicLayout>
                <CompanyList />
              </PublicLayout>
            } />

            <Route path="/companies/:id" element={
              <PublicLayout>
                <CompanyDetails />
              </PublicLayout>
            } />

            <Route path="/auth/linkedin/callback" element={<LinkedInCallback />} />

            {/* ===================================================== */}
            {/* ================= RECRUITER ROUTES ================== */}
            {/* ===================================================== */}

            <Route path="/recruiter" element={
              <RecruiterRoute>
                <RecruiterLayout />
              </RecruiterRoute>
            }>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<RecruiterDashboard />} />
              <Route path="company" element={<CompanyProfile />} />
              <Route path="manage-jobs" element={<RecruiterManageJobs />} />
              <Route path="post-job" element={<RecruiterPostJob />} />
              <Route path="applicants" element={<RecruiterApplicants />} />
              <Route path="analytics" element={<RecruiterAnalytics />} />
              <Route path="profile" element={<UserProfile />} />
            </Route>

            {/* ===================================================== */}
            {/* ================= JOB SEEKER ROUTES ================= */}
            {/* ===================================================== */}

            <Route path="/jobseeker" element={
              <JobSeekerRoute>
                <JobSeekerLayout />
              </JobSeekerRoute>
            }>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<JobSeekerDashboard />} />
              <Route path="applications" element={<JobSeekerApplications />} />
              <Route path="wishlist" element={<JobSeekerWishlist />} />
              <Route path="profile" element={<UserProfile />} />
            </Route>

            {/* ===================================================== */}
            {/* ================= ADMIN ROUTES ====================== */}
            {/* ===================================================== */}

            <Route path="/admin" element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }>
              <Route index element={<AdminDashboard />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="manage-users" element={<ManageUsers />} />
              <Route path="manage-jobs" element={<ManageJobs />} />
              <Route path="post-job" element={<PostJob />} />
              <Route path="view-applicants" element={<ViewApplicants />} />
              <Route path="activity-logs" element={<ActivityLogs />} />
              <Route path="analytics" element={<Analytics />} />
            </Route>

            {/* ===================================================== */}
            {/* ================= PROTECTED FALLBACK ================ */}
            {/* ===================================================== */}

            <Route path="/*" element={
              <MainLayout>
                <ProtectedRoutes />
              </MainLayout>
            } />

            </Routes>
          </JobSearchProvider>
        </Router>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;

