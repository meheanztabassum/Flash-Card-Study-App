import { useEffect, useState } from 'react';
import FlashCard from './FlashCard.jsx';

function FlashCardApp() {
  const [cards, setCards] = useState([]);
  const [frontText, setFrontText] = useState("");
  const [backText, setBackText] = useState("");

  // Load saved flashcards from localStorage on first render

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("flashcards"));
    if (saved) setCards(saved);
  }, []);

  // Save flashcards to localStorage whenever cards change

  useEffect(() => {
    localStorage.setItem("flashcards", JSON.stringify(cards));
  }, [cards]);

  // Add a new flashcard
  
  const addCard = () => {
    if (frontText.trim() === "" || backText.trim() === "") return;
    const newCard = {
      id: Date.now(),
      front: frontText,
      back: backText,
    };
    setCards([newCard, ...cards]);
    setFrontText("");
    setBackText("");
  };

  const deleteCard = (id) => {
    setCards(cards.filter((c) => c.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-gray-800 text-white px-6 py-10 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-8 text-center tracking-wide">
       FLASH-CARD STUDY APP 📘
      </h1>

  
      <div className="mb-10 w-full max-w-xl flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Front (Question)"
          value={frontText}
          onChange={(e) => setFrontText(e.target.value)}
          className="flex-1 px-4 py-2 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="text"
          placeholder="Back (Answer)"
          value={backText}
          onChange={(e) => setBackText(e.target.value)}
          className="flex-1 px-4 py-2 rounded-lg bg-white text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={addCard}
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition duration-300">
          Add Card
        </button>
      </div>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {cards.length === 0 ? (
          <p className="text-gray-300 italic">No flashcards yet. Add some!</p>
        ) : (
          cards.map((card) => (
            <FlashCard key={card.id} card={card} onDelete={deleteCard} />
          ))
        )}
      </div>
    </div>
  );
}

export default FlashCardApp;