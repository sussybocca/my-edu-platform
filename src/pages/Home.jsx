import React from 'react';
import { Link } from 'react-router-dom';
import LessonCard from '../components/LessonCard';

function Home() {
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Welcome to My Edu Platform</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link to="/typing-lessons">
          <LessonCard title="Typing Lessons" description="Improve your typing skills" />
        </Link>
        <Link to="/coding-lessons">
          <LessonCard title="Coding Lessons" description="Learn coding step by step" />
        </Link>
        <Link to="/tips">
          <LessonCard title="Tips" description="Tips to improve your learning" />
        </Link>
        <Link to="/challenges">
          <LessonCard title="Challenges" description="Solve coding and typing challenges" />
        </Link>
        <Link to="/leaderboard">
          <LessonCard title="Leaderboard" description="See top learners" />
        </Link>
        <Link to="/os-builder">
          <LessonCard title="OS Builder" description="Build your custom OS" />
        </Link>
      </div>
    </div>
  );
}

export default Home;
