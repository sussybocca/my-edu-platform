import React from 'react';

function LessonCard({ title, description, onClick }) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg cursor-pointer" onClick={onClick}>
      <h2 className="font-bold text-lg">{title}</h2>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

export default LessonCard;
