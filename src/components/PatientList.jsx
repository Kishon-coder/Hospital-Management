export default function PatientList({ patients, onEdit, onDelete }) {
  if (!patients.length) return <p className="subtle">No patients yet.</p>;

  return (
    <div className="list table">
      <div className="thead">
        <div className="cell">Name</div>
        <div className="cell">Age</div>
        <div className="cell">Disease</div>
        <div className="cell">Doctor</div>
        <div className="cell">Actions</div>
      </div>

      {patients.map(p => (
        <div className="trow" key={p._id}>
          <div className="cell">{p.name}</div>
          <div className="cell subtle">{p.age}</div>
          <div className="cell subtle">{p.disease}</div>
          <div className="cell"><span className="badge">{p.doctor?.name}</span></div>
          <div className="cell">
            <div className="hstack">
              <button className="btn secondary" onClick={() => onEdit(p)}>Edit</button>
              <button className="btn danger" onClick={() => onDelete(p._id)}>Delete</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
