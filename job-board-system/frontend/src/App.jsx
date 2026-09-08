import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CandidateDashboard from "./pages/candidate/CandidateDashboard";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import ApplyJob from "./pages/candidate/ApplyJob";
import MyResume from "./pages/candidate/MyResume";
import MyApplications from "./pages/candidate/MyApplications";
import PostJob from "./pages/employer/PostJob";
import MyJobs from "./pages/employer/MyJobs";
import EmployerDashboard from "./pages/employer/EmployerDashboard";
import EmployerApplications from "./pages/employer/EmployerApplications";
import EmployerNotifications from "./pages/employer/EmployerNotifications";
import CandidateNotifications from "./pages/candidate/CandidateNotifications";
import ProtectedRoute from "./components/ProtectedRoute";
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/candidate/dashboard" element={<CandidateDashboard />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/jobs/:id/apply" element={<ApplyJob />} />

          <Route
            path="/candidate/dashboard"
            element={
              <ProtectedRoute role="candidate">
                <CandidateDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/candidate/resume"
            element={
              <ProtectedRoute role="candidate">
                <MyResume />
              </ProtectedRoute>
            }
          />

          <Route
            path="/candidate/applications"
            element={
              <ProtectedRoute role="candidate">
                <MyApplications />
              </ProtectedRoute>
            }
          />

          <Route
            path="/candidate/notifications"
            element={
              <ProtectedRoute role="candidate">
                <CandidateNotifications />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employer/dashboard"
            element={
              <ProtectedRoute role="employer">
                <EmployerDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/employer/post-job"
            element={
              <ProtectedRoute role="employer">
                <PostJob />
              </ProtectedRoute>
            }
          />

          <Route
            path="/employer/jobs"
            element={
              <ProtectedRoute role="employer">
                <MyJobs />
              </ProtectedRoute>
            }
          />

          <Route
            path="/employer/applications"
            element={
              <ProtectedRoute role="employer">
                <EmployerApplications />
              </ProtectedRoute>
            }
          />

          <Route
            path="/employer/notifications"
            element={
              <ProtectedRoute role="employer">
                <EmployerNotifications />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
