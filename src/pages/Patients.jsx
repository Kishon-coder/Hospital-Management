import { useState, useEffect } from "react";
import axios from "axios";
import PatientForm from "../components/PatientForm";
import PatientList from "../components/PatientList";

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [editing, setEditing] = useState(null);

  useEffect(() => { fetchAll(); }, []);
  const fetchAll = async () => {
    const [p, d] = await Promise.all([
      axios.get("http://localhost:5000/api/patients"),
      axios.get("http://localhost:5000/api/doctors")
    ]);
    setPatients(p.data); setDoctors(d.data);
  };

  const addPatient = async (form) => {
    const res = await axios.post("http://localhost:5000/api/patients", form);
    setPatients(prev => [...prev, res.data]);
  };
  const updatePatient = async (id, form) => {
    const res = await axios.put(`http://localhost:5000/api/patients/${id}`, form);
    setPatients(prev => prev.map(p => p._id === id ? res.data : p));
    setEditing(null);
  };
  const deletePatient = async (id) => {
    await axios.delete(`http://localhost:5000/api/patients/${id}`);
    setPatients(prev => prev.filter(p => p._id !== id));
  };

  return (
    <div className="container">
      <div className="section">
        <h2 className="title">Patients</h2>
        <PatientForm doctors={doctors} onAdd={addPatient} onUpdate={updatePatient} editing={editing} />
        <div className="space" />
        <PatientList patients={patients} onEdit={setEditing} onDelete={deletePatient} />
      </div>
    </div>
  );
}
