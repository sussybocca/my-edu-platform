import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import TypingLessons from './pages/TypingLessons';
import CodingLessons from './pages/CodingLessons';
import Tips from './pages/Tips';
import Challenges from './pages/Challenges';
import LeaderboardPage from './pages/LeaderboardPage';
import OSBuilderPage from './pages/OSBuilderPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/typing-lessons" element={<TypingLessons />} />
      <Route path="/coding-lessons" element={<CodingLessons />} />
      <Route path="/tips" element={<Tips />} />
      <Route path="/challenges" element={<Challenges />} />
      <Route path="/leaderboard" element={<LeaderboardPage />} />
      <Route path="/os-builder" element={<OSBuilderPage />} />
    </Routes>
  );
}

export default App;
