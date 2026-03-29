import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import CreateProgram from "./pages/CreateProgram";
import CreateApplicant from "./pages/CreateApplicant";
import AllocateSeat from "./pages/AllocateSeat";
import Navbar from "./components/Navbar";
import ApplicantList from "./pages/ApplicantList";

function App() {
  return (
    <BrowserRouter>
    <Navbar /> 
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/program" element={<CreateProgram />} />
        <Route path="/applicant" element={<CreateApplicant />} />
        <Route path="/allocate" element={<AllocateSeat />} />
        <Route path="/applicants-list" element={<ApplicantList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;