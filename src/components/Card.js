import React from "react";
import { FaQuestion } from "react-icons/fa";

function Card({ card, isFlipped, isMatched, onFlip }) {

  const handleClick = () => {
    if (!isFlipped && !isMatched) {
      onFlip(card.id);
    }
  };

  const isOpen = isFlipped || isMatched;
  const IconComponent = card.icon;

  const cardClass = `
  w-20 h-20 flex items-center justify-center text-3xl
  rounded-xl cursor-pointer select-none
  transition-all duration-300 transform
  hover:scale-110 hover:shadow-2xl
  ${
    isOpen
      ? "bg-white shadow-md rotate-0"
      : "bg-gradient-to-br from-purple-500 to-indigo-600 text-white"
  }
  ${isMatched ? "ring-4 ring-green-400 opacity-80" : ""}
  `;

  return (
    <div onClick={handleClick} className={cardClass}>
      {isOpen ? (
        <span className="animate-bounce">
          <IconComponent style={{ color: card.color }} />
        </span>
      ) : (
        <FaQuestion className="text-white/70 text-xl" />
      )}
    </div>
  );
}

export default Card;