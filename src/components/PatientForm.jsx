import { useState, useEffect } from "react";

export default function PatientForm({ doctors, onAdd, onUpdate, editing }) {
  const [form, setForm] = useState({ name: "", age: "", disease: "", doctor: "" });

  useEffect(() => {
    if (editing) {
      setForm({
        name: editing.name || "",
        age: editing.age || "",
        disease: editing.disease || "",
        doctor: editing.doctor?._id || ""
      });
    } else {
      setForm({ name: "", age: "", disease: "", doctor: "" });
    }
  }, [editing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.doctor) return;
    if (editing) onUpdate(editing._id, form); else onAdd(form);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input placeholder="Patient Name *" value={form.name}
             onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Age" value={form.age}
             onChange={e => setForm({ ...form, age: e.target.value })} />
      <input className="full" placeholder="Disease" value={form.disease}
             onChange={e => setForm({ ...form, disease: e.target.value })} />
      <select className="full" value={form.doctor}
              onChange={e => setForm({ ...form, doctor: e.target.value })}>
        <option value="">Select Doctor *</option>
        {doctors.map(d => <option key={d._id} value={d._id}>{d.name}</option>)}
      </select>
      <div className="hstack">
        <button className="btn" type="submit">{editing ? "Update" : "Add Patient"}</button>
        {editing && (
          <button type="button" className="btn danger" onClick={() => window.location.reload()}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
