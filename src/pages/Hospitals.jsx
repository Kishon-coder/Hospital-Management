import { useState, useEffect } from "react";
import axios from "axios";
import HospitalForm from "../components/HospitalForm";

export default function Hospitals() {
  const [hospitals, setHospitals] = useState([]);

  useEffect(() => { fetchHospitals(); }, []);
  const fetchHospitals = async () => {
    const res = await axios.get("http://localhost:5000/api/hospitals");
    setHospitals(res.data);
  };
  const addHospital = async (form) => {
    const res = await axios.post("http://localhost:5000/api/hospitals", form);
    setHospitals(prev => [...prev, res.data]);
  };

  return (
    <div className="container">
      <div className="section">
        <h2 className="title">Hospitals</h2>
        <HospitalForm onAdd={addHospital} />
        <div className="space" />
        <div className="list table">
          <div className="thead">
            <div className="cell">Name</div>
            <div className="cell">Address</div>
            <div className="cell">Contact</div>
          </div>
          {hospitals.map(h => (
            <div className="trow" key={h._id}>
              <div className="cell">{h.name}</div>
              <div className="cell subtle">{h.address}</div>
              <div className="cell subtle">{h.contact}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
