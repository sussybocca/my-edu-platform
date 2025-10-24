import React from 'react';

function Leaderboard({ users }) {
  return (
    <div>
      <h2 className="font-bold text-xl mb-4">Leaderboard</h2>
      <ul>
        {users.map((user, idx) => (
          <li key={user.id} className="mb-2">
            {idx + 1}. {user.name} - {user.points} pts
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Leaderboard;
