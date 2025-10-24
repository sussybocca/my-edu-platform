import React, { useState } from 'react';
import TypingLesson from '../components/TypingLesson';
import { typingLessons } from '../utils/typingLessons';

function TypingLessons() {
  const [completedLessons, setCompletedLessons] = useState([]);

  const handleComplete = (index) => {
    if (!completedLessons.includes(index)) {
      setCompletedLessons([...completedLessons, index]);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Typing Lessons</h1>
      {typingLessons.map((lesson, index) => (
        <TypingLesson
          key={index}
          lessonText={lesson}
          lessonIndex={index}
          onComplete={handleComplete}
        />
      ))}
      <p className="mt-4 font-semibold">
        Completed {completedLessons.length}/{typingLessons.length} lessons
      </p>
    </div>
  );
}

export default TypingLessons;
