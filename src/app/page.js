"use client";

import React, { useState, useEffect } from "react";
import GameBoard from "../components/GameBoard";
import ScoreBoard from "../components/ScoreBoard";

import { GiCardJoker } from "react-icons/gi";
import {
  FaAppleAlt,
  FaLemon,
  FaHeart,
  FaStar,
  FaCar,
  FaCloud,
  FaMoon,
  FaSun,
} from "react-icons/fa";

const ICONS = [
  { icon: FaAppleAlt, color: "#ef4444" },
  { icon: FaLemon, color: "#eab308" },
  { icon: FaHeart, color: "#ec4899" },
  { icon: FaStar, color: "#f97316" },
  { icon: FaCar, color: "#22c55e" },
  { icon: FaCloud, color: "#0ea5e9" },
  { icon: FaMoon, color: "#6366f1" },
  { icon: FaSun, color: "#facc15" },
];

const shuffleArray = (array) => {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
};

export default function Home() {
  const [difficulty, setDifficulty] = useState(4);
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);

  const createCards = () => {
    const selectedIcons = ICONS.slice(0, difficulty);

    const paired = selectedIcons.flatMap((item, index) => [
      {
        id: index * 2,
        icon: item.icon,
        color: item.color,
        pairId: index,
      },
      {
        id: index * 2 + 1,
        icon: item.icon,
        color: item.color,
        pairId: index,
      },
    ]);

    return shuffleArray(paired);
  };

  useEffect(() => {
    setCards(createCards());
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setTime(0);
  }, [difficulty]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (flippedCards.length === 2) {
      const [firstId, secondId] = flippedCards;

      const firstCard = cards.find((c) => c.id === firstId);
      const secondCard = cards.find((c) => c.id === secondId);

      setMoves((prev) => prev + 1);

      if (firstCard.pairId === secondCard.pairId) {
        setMatchedCards((prev) => [...prev, firstId, secondId]);
        setFlippedCards([]);
      } else {
        const timer = setTimeout(() => {
          setFlippedCards([]);
        }, 800);

        return () => clearTimeout(timer);
      }
    }
  }, [flippedCards, cards]);

  const handleCardFlip = (id) => {
    if (flippedCards.length < 2 && !flippedCards.includes(id)) {
      setFlippedCards((prev) => [...prev, id]);
    }
  };

  const resetGame = () => {
    setCards(createCards());
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setTime(0);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 p-4">
      <h1 className="text-4xl font-bold mb-6 text-white flex items-center gap-3">
        <GiCardJoker className="text-yellow-300 text-4xl" />
        Memory Card Game
      </h1>

      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setDifficulty(4)}
          className="px-4 py-2 bg-green-500 rounded-lg hover:bg-green-400 text-white"
        >
          Easy
        </button>

        <button
          onClick={() => setDifficulty(6)}
          className="px-4 py-2 bg-yellow-500 rounded-lg hover:bg-yellow-400 text-white"
        >
          Medium
        </button>

        <button
          onClick={() => setDifficulty(8)}
          className="px-4 py-2 bg-red-500 rounded-lg hover:bg-red-400 text-white"
        >
          Hard
        </button>
      </div>

      <ScoreBoard
        moves={moves}
        time={time}
        matchedCount={matchedCards.length / 2}
        totalPairs={difficulty}
        onReset={resetGame}
      />

      <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl shadow-2xl">
        <GameBoard
          cards={cards}
          flippedCards={flippedCards}
          matchedCards={matchedCards}
          onFlip={handleCardFlip}
        />
      </div>
    </div>
  );
}