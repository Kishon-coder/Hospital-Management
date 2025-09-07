import { useState } from "react";

export default function DoctorForm({ hospitals, onAdd }) {
  const [form, setForm] = useState({ name: "", specialization: "", hospital: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.hospital) return;
    onAdd(form);
    setForm({ name: "", specialization: "", hospital: "" });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input placeholder="Doctor Name *" value={form.name}
             onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Specialization" value={form.specialization}
             onChange={e => setForm({ ...form, specialization: e.target.value })} />
      <select className="full" value={form.hospital}
              onChange={e => setForm({ ...form, hospital: e.target.value })}>
        <option value="">Select Hospital *</option>
        {hospitals.map(h => <option key={h._id} value={h._id}>{h.name}</option>)}
      </select>
      <div className="hstack">
        <button className="btn secondary" type="submit">Add Doctor</button>
      </div>
    </form>
  );
}
