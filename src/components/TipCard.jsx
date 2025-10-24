import React from 'react';

function TipCard({ tip }) {
  return (
    <div className="border rounded-lg p-3 shadow mb-2">
      <p>{tip}</p>
    </div>
  );
}

export default TipCard;
