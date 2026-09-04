import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyRegistrations from "./pages/MyRegistrations";
import RegisterEvent from "./pages/RegisterEvent";
import OrganizerDashboard from "./pages/OrganizerDashboard";
import CreateEvent from "./pages/createEvent";
import OrganizerRegister from "./pages/OrganizerRegister";
import EventRegistrations from "./pages/EventRegistrations";
import EditEvent from "./pages/EditEvent";
import VerifyEmail from "./pages/VerifyEmail";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import "./App.css";
function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/my-registrations" element={<MyRegistrations />} />
        <Route path="/events/:id/register" element={<RegisterEvent />} />
        <Route path="/organizer" element={<OrganizerDashboard />} />
        <Route path="/organizer/events/create" element={<CreateEvent />} />
        <Route path="/organizer/register" element={<OrganizerRegister />} />
        <Route path="/organizer/events/:id/edit" element={<EditEvent />} />
        <Route
          path="/organizer/events/:eventId/registrations"
          element={<EventRegistrations />}
        />
        <Route path="/verify-email/:token" element={<VerifyEmail />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
      </Routes>
    </>
  );
}

export default App;
