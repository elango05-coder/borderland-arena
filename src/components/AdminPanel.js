import React from "react";

function AdminPanel() {
  return (
    <div className="round-box">
      <h2>ADMIN CONTROL PANEL</h2>

      <button className="button">Start Round</button>
      <button className="button">End Round</button>
      <button className="button">Announce Elimination</button>
    </div>
  );
}

export default AdminPanel;
