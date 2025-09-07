import { useState } from "react";

export default function HospitalForm({ onAdd }) {
  const [form, setForm] = useState({ name: "", address: "", contact: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name) return;
    onAdd(form);
    setForm({ name: "", address: "", contact: "" });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input placeholder="Hospital Name *" value={form.name}
             onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Address" value={form.address}
             onChange={e => setForm({ ...form, address: e.target.value })} />
      <div className="hstack full">
        <input className="full" placeholder="Contact" value={form.contact}
               onChange={e => setForm({ ...form, contact: e.target.value })} />
        <button className="btn" type="submit">Add</button>
      </div>
    </form>
  );
}
