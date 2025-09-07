import { useState, useEffect } from "react";
import axios from "axios";
import DoctorForm from "../components/DoctorForm";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [hospitals, setHospitals] = useState([]);

  useEffect(() => { fetch(); }, []);
  const fetch = async () => {
    const [d, h] = await Promise.all([
      axios.get("http://localhost:5000/api/doctors"),
      axios.get("http://localhost:5000/api/hospitals")
    ]);
    setDoctors(d.data); setHospitals(h.data);
  };
  const addDoctor = async (form) => {
    const res = await axios.post("http://localhost:5000/api/doctors", form);
    setDoctors(prev => [...prev, res.data]);
  };

  return (
    <div className="container">
      <div className="section">
        <h2 className="title">Doctors</h2>
        <DoctorForm hospitals={hospitals} onAdd={addDoctor} />
        <div className="space" />
        <div className="list table">
          <div className="thead">
            <div className="cell">Name</div>
            <div className="cell">Specialization</div>
            <div className="cell">Hospital</div>
          </div>
          {doctors.map(d => (
            <div className="trow" key={d._id}>
              <div className="cell">{d.name}</div>
              <div className="cell subtle">{d.specialization}</div>
              <div className="cell"><span className="badge">{d.hospital?.name}</span></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
