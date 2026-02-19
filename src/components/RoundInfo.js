import React from "react";

function RoundInfo({ round }) {
  return (
    <div className="round-box">
      <h2>ROUND {round}</h2>
      <p>
        Each team is shown four hidden cards. Once selected,
        remaining cards are permanently locked.
      </p>
      <p>
        Low performing teams will face elimination.
        Choose wisely.
      </p>
    </div>
  );
}

export default RoundInfo;
