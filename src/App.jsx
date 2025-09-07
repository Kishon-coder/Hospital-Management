import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hospitals from "./pages/Hospitals";
import Doctors from "./pages/Doctors";
import Patients from "./pages/Patients";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Hospitals />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/patients" element={<Patients />} />
      </Routes>
    </div>
  );
}

export default App;
