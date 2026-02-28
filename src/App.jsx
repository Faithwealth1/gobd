import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

// GOBD pages
import GobdDashboard from "./pages/gobd/dashboard";
import GobdIndividuals from "./pages/gobd/individuals";
import GobdChatUsers from "./pages/gobd/chatUsers";
import GobdIndividualsRequest from "./pages/gobd/individualRequest";
import GobdCarDiagnoses from "./pages/gobd/carDiagnoses";
import GobdMessages from "./pages/gobd/messages";
import GobdSettings from "./pages/gobd/settings";
import GobdSupport from "./pages/gobd/support";
import GobdLogin from "./pages/gobd/login";
import GobdSignup from "./pages/gobd/signup";
import GobdVerification from "./pages/gobd/verification";

// Fleet pages
import FleetDashboard from "./pages/fleet/dashboard";
import FleetIndividuals from "./pages/fleet/individuals";
import FleetIndividualsRequest from "./pages/fleet/individualRequest";
import FleetCarDiagnoses from "./pages/fleet/carDiagnoses";
import FleetSettings from "./pages/fleet/settings";
import FleetSupport from "./pages/fleet/support";
import FleetLogin from "./pages/fleet/login";
import FleetSignup from "./pages/fleet/signup";
import FleetVerification from "./pages/fleet/verification";

import { AppProvider } from "./pages/tools/AppContext";

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Routes>
          {/* Default route - GOBD Dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* Auth Routes */}
          <Route path="/login" element={<GobdLogin />} />
          <Route path="/signup" element={<GobdSignup />} />
          <Route path="/verification" element={<GobdVerification />} />

          {/* GOBD Routes */}
          <Route path="/dashboard" element={<GobdDashboard />} />
          <Route path="/individuals" element={<GobdIndividuals />} />
          <Route path="/individuals_ChatUsers" element={<GobdChatUsers />} />
          <Route
            path="/individualsRequest"
            element={<GobdIndividualsRequest />}
          />
          <Route path="/car_diagnoses" element={<GobdCarDiagnoses />} />
          <Route path="/messages" element={<GobdMessages />} />
          <Route path="/settings" element={<GobdSettings />} />
          <Route path="/support" element={<GobdSupport />} />

          {/* Fleet Routes */}
          <Route path="/fleet/dashboard" element={<FleetDashboard />} />
          <Route path="/fleet/individuals" element={<FleetIndividuals />} />
          <Route
            path="/fleet/individualsRequest"
            element={<FleetIndividualsRequest />}
          />
          <Route path="/fleet/car_diagnoses" element={<FleetCarDiagnoses />} />
          <Route path="/fleet/settings" element={<FleetSettings />} />
          <Route path="/fleet/support" element={<FleetSupport />} />
        </Routes>
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
