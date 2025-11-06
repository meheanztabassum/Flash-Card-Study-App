import { useState } from "react";
import './index.css';

export default function FlashCard({ card, onDelete }) {
  const { id, front, back } = card;
  const [flipped, setFlipped] = useState(false); 

  return (
    <div
      className="w-64 h-40 perspective cursor-pointer"
      onClick={() => setFlipped(!flipped)} 
    >
      <div
        className={`relative w-full h-full duration-500 transform-style preserve-3d ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front Side */}
        <div className="absolute w-full h-full bg-blue-100 text-gray-800 rounded-xl shadow-md flex items-center justify-center text-center p-4 backface-hidden">
          {front}
        </div>

        {/* Back Side */}
        <div className="absolute w-full h-full bg-blue-800 text-white rounded-xl shadow-md flex flex-col items-center justify-center text-center p-4 rotate-y-180 backface-hidden">
          <p>{back}</p>
          <button
            className="mt-4 px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-sm rounded"
            onClick={(e) => {
              e.stopPropagation(); // Prevent flip on delete
              onDelete(id);
            }}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}