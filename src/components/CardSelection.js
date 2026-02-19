import React, { useState } from "react";
const flipSound = new Audio("/sounds/flipsound.mp3");


const cards = [
  { suit: "♣", type: "Clubs" },
  { suit: "♦", type: "Diamonds" },
  { suit: "♥", type: "Hearts" },
  { suit: "♠", type: "Spades" },
];

function CardSelection() {
  const [selected, setSelected] = useState(null);
const handleSelect = (index) => {
  if (selected === null) {
    flipSound.currentTime = 0;
    flipSound.play();
    setSelected(index);
  }
};

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>Select Your Card</h2>

      <div className="card-container">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`flip-card ${
              selected !== null && selected === index ? "flipped" : ""
            } ${
              selected !== null && selected !== index ? "locked" : ""
            }`}
            onClick={() => handleSelect(index)}
          >
            <div className="flip-card-inner">
              {/* Front Side */}
              <div className="flip-card-front">?</div>

              {/* Back Side */}
              <div className="flip-card-back">
                <span>{card.suit}</span>
                <p>{card.type}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CardSelection;
