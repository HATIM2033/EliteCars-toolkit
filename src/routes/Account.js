import React, { useState } from "react";
import "../styles/Account.css";

export default function Account() {
  
  const [user, setUser] = useState({
    name: "Hamza Boufous",
    email: "hamzaboufous@gmail.com",
    phone: "+212 6 23 35 84 91",
    city: "Casablanca",
    bio: "Car lover & collector. Contact me for exclusive deals.",
    avatar: "/userprofil.png",
    company: "Elite Cars "
  });

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(user);

  // sample incoming requests (mock). In real app this comes from server.
  const [requests, setRequests] = useState([
    {
      id: "r1",
      type: "purchase", // purchase | testdrive | info
      carId: "c1",
      carName: "Mercedes-AMG CLE 53",
      date: "2025-11-20",
      slot: "Morning",
      message: "Interested in buying, need payment options and delivery.",
      name: "Youssef El Idrissi",
      email: "y.elidrissi@mail.com",
      phone: "+212600111222",
      status: "pending"
    },
    {
      id: "r2",
      type: "testdrive",
      carId: "c2",
      carName: "Porsche 911 Turbo S",
      date: "2025-11-22",
      slot: "Afternoon",
      message: "Would like a 30-min test drive, please confirm availability.",
      name: "Sara Bennani",
      email: "s.bennani@mail.com",
      phone: "+212600333444",
      status: "pending"
    },
    {
      id: "r3",
      type: "info",
      carId: "c3",
      carName: "Range Rover SVR",
      date: "",
      slot: "",
      message: "Send full specification & financing options.",
      name: "Omar Khalid",
      email: "omar.k@example.com",
      phone: "+212600555666",
      status: "resolved"
    }
  ]);

  const [selectedReq, setSelectedReq] = useState(null);

  function startEdit() {
    setForm(user);
    setEditing(true);
  }
  function cancelEdit() {
    setEditing(false);
  }
  function saveEdit(e) {
    e.preventDefault();
    setUser(form);
    setEditing(false);
    alert("Profile updated");
  }
  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  // Request actions
  function openRequest(id) {
    const r = requests.find(x => x.id === id);
    setSelectedReq(r || null);
  }
  function closeRequestPanel() {
    setSelectedReq(null);
  }
  function markResolved(id) {
    setRequests(prev => prev.map(r => (r.id === id ? { ...r, status: "resolved" } : r)));
    if (selectedReq && selectedReq.id === id) setSelectedReq({ ...selectedReq, status: "resolved" });
  }
  function deleteRequest(id) {
    if (!window.confirm("Delete this request?")) return;
    setRequests(prev => prev.filter(r => r.id !== id));
    if (selectedReq && selectedReq.id === id) setSelectedReq(null);
  }

  // Add quick sample request (demo)
  function addSampleRequest(type = "info") {
    const newReq = {
      id: "r" + Math.random().toString(36).slice(2, 8),
      type,
      carId: "c1",
      carName: "Sample Car",
      date: type === "info" ? "" : "2025-12-01",
      slot: type === "info" ? "" : "Evening",
      message: "Client asked via site contact form.",
      name: "Demo User",
      email: "demo.user@example.com",
      phone: "+212600000000",
      status: "pending"
    };
    setRequests(prev => [newReq, ...prev]);
  }

  return (
    <div className="account-page">
      <div className="account-container">
        <div className="account-card">

          {/* LEFT column */}
          <div className="account-left">
            <div className="avatar-wrap">
              <img src={user.avatar} alt="avatar" className="avatar" />
              <div className="avatar-edit-hint">Upload a photo (optional)</div>
            </div>

            <div className="basic-info">
              <h2 className="user-name">{user.name}</h2>
              <p className="user-role">{user.company}</p>

              <div className="contact-row">
                <div>
                  <strong>Email</strong>
                  <div className="muted">{user.email}</div>
                </div>
                <div>
                  <strong>Phone</strong>
                  <div className="muted">{user.phone}</div>
                </div>
              </div>

              <div className="meta-row">
                <div>
                  <strong>City</strong>
                  <div className="muted">{user.city}</div>
                </div>
                <div>
                  <strong>Listings</strong>
                  <div className="muted">3 active</div>
                </div>
              </div>

              <div className="bio-box">
                <h4>About</h4>
                <p className="muted">{user.bio}</p>
              </div>

              <div className="actions">
                <button className="btn-secondary" onClick={startEdit}>Edit profile</button>
                <button className="btn-ghost" onClick={() => alert("Logged out (demo)")}>Logout</button>
              </div>
            </div>
          </div>

          {/* RIGHT column */}
          <div className="account-right">
            {/* Top overview or edit form */}
            {!editing ? (
              <div className="panel">
                <h3>Account overview</h3>
                <p className="muted">Summary of your profile and recent requests. Click a request to view details.</p>

                <div className="overview-grid">
                  <div className="overview-item">
                    <label>Full name</label>
                    <div className="value">{user.name}</div>
                  </div>
                  <div className="overview-item">
                    <label>Email</label>
                    <div className="value">{user.email}</div>
                  </div>
                  <div className="overview-item">
                    <label>Phone</label>
                    <div className="value">{user.phone}</div>
                  </div>
                  <div className="overview-item">
                    <label>City</label>
                    <div className="value">{user.city}</div>
                  </div>
                  <div className="overview-item" style={{gridColumn: "1 / -1"}}>
                    <label>Company</label>
                    <div className="value">{user.company}</div>
                  </div>
                </div>
              </div>
            ) : (
              <form className="panel form-panel" onSubmit={saveEdit}>
                <h3>Edit profile</h3>

                <div className="form-row">
                  <label>Full name</label>
                  <input name="name" value={form.name} onChange={handleChange} required />
                </div>

                <div className="form-row">
                  <label>Email</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} required />
                </div>

                <div className="form-row">
                  <label>Phone</label>
                  <input name="phone" value={form.phone} onChange={handleChange} />
                </div>

                <div className="form-row">
                  <label>City</label>
                  <input name="city" value={form.city} onChange={handleChange} />
                </div>

                <div className="form-row">
                  <label>Company</label>
                  <input name="company" value={form.company} onChange={handleChange} />
                </div>

                <div className="form-row">
                  <label>Bio</label>
                  <textarea name="bio" value={form.bio} onChange={handleChange} />
                </div>

                <div className="form-actions">
                  <button type="button" className="btn-ghost" onClick={cancelEdit}>Cancel</button>
                  <button type="submit" className="btn-primary">Save changes</button>
                </div>
              </form>
            )}

            {/* Requests Section */}
            <div className="requests-section">
              <div className="requests-header">
                <h3>Client requests</h3>
                <div className="requests-actions">
                  <button className="btn-ghost" onClick={() => addSampleRequest("purchase")}>+ Sample Purchase</button>
                  <button className="btn-ghost" onClick={() => addSampleRequest("testdrive")}>+ Sample Test</button>
                  <button className="btn-ghost" onClick={() => addSampleRequest("info")}>+ Sample Info</button>
                </div>
              </div>

              <div className="requests-list">
                {requests.length === 0 ? (
                  <p className="muted">No requests yet.</p>
                ) : (
                  requests.map(r => (
                    <div key={r.id} className={`request-row ${r.status === "resolved" ? "resolved" : ""}`}>
                      <div className="req-left">
                        <div className="req-type">{r.type === "purchase" ? "Purchase" : r.type === "testdrive" ? "Test Drive" : "Info"}</div>
                        <div className="req-meta">{r.carName} • {r.date || "—"} • {r.slot || "—"}</div>
                        <div className="req-by">{r.name} • <span className="muted">{r.email}</span></div>
                      </div>

                      <div className="req-actions">
                        <button className="btn-small" onClick={() => openRequest(r.id)}>View</button>
                        <button className="btn-small" onClick={() => markResolved(r.id)}>{r.status === "resolved" ? "Resolved" : "Mark Resolved"}</button>
                        <button className="btn-small danger" onClick={() => deleteRequest(r.id)}>Delete</button>
                      </div>
                    </div>
                )))}
              </div>
            </div>

            {/* Selected request panel */}
            {selectedReq && (
              <div className="request-panel">
                <div className="rp-header">
                  <h4>Request details</h4>
                  <button className="btn-ghost" onClick={closeRequestPanel}>Close</button>
                </div>
                <div className="rp-body">
                  <div><strong>Type:</strong> {selectedReq.type}</div>
                  <div><strong>Car:</strong> {selectedReq.carName} ({selectedReq.carId})</div>
                  <div><strong>Date / Slot:</strong> {selectedReq.date || "—"} / {selectedReq.slot || "—"}</div>
                  <div><strong>From:</strong> {selectedReq.name} — {selectedReq.email} — {selectedReq.phone}</div>
                  <div style={{marginTop:8}}><strong>Message:</strong><p className="muted">{selectedReq.message}</p></div>
                  <div className="rp-actions">
                    <button className="btn-secondary" onClick={() => markResolved(selectedReq.id)}>Mark as resolved</button>
                    <button className="btn-ghost" onClick={() => { navigator.clipboard?.writeText(JSON.stringify(selectedReq)); alert('Copied'); }}>Copy</button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
