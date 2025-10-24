import React, { useState } from 'react';
import { useUser } from '../context/UserContext';

function TypingLesson({ lessonText, lessonIndex, onComplete }) {
  const [input, setInput] = useState('');
  const { addPoints } = useUser();

  const handleChange = (e) => setInput(e.target.value);

  const correctChars = lessonText
    .split('')
    .filter((char, idx) => char === input[idx]).length;

  const accuracy = input.length === 0 ? 0 : ((correctChars / input.length) * 100).toFixed(2);

  const handleComplete = () => {
    if (accuracy >= 90) {
      addPoints(10); // Award 10 points
      onComplete(lessonIndex);
      alert('Lesson completed! 10 points awarded.');
    } else {
      alert('Accuracy too low. Try again!');
    }
  };

  return (
    <div className="p-4 border rounded shadow-md mb-4">
      <p className="mb-2">{lessonText}</p>
      <input
        type="text"
        className="w-full border p-2 rounded mb-2"
        value={input}
        onChange={handleChange}
      />
      <p>Accuracy: {accuracy}%</p>
      <button
        onClick={handleComplete}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mt-2"
      >
        Complete Lesson
      </button>
    </div>
  );
}

export default TypingLesson;
