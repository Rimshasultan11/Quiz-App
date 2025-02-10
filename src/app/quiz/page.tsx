'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import pic from '../../../public/pic.gif';

const quizData = [
  { 
    question: 'The next.js is based upon ____?', 
    options: ["JavaScript", "Python", "React", "Java"],
    correct: 'React  ' 
  },
  { 
    question: 'Next.js is a ____ framework?', 
    options: ["Frontend", "Backend", "Fullstack", "Database"],
    correct: 'Fullstack' 
  },
  { 
    question: 'Which company developed Next.js?', 
    options: ["Google", "Facebook", "Vercel", "Amazon"],
    correct: 'Vercel' 
  }
];


const optionLabels = ['A', 'B', 'C', 'D'];

export default function QuizPage() {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showTryAgain, setShowTryAgain] = useState(false);

  const handleSubmit = () => {
    if (!selectedAnswer) {
      alert('Please select an answer!');
      return;
    }

    if (selectedAnswer.trim() === quizData[currentQuestionIndex].correct.trim()) {
      if (currentQuestionIndex < quizData.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
        setShowTryAgain(false);
      } else {
        router.push('/success');
      }
    } else {
      setShowTryAgain(true);
    }
  };

  return (
    <div className="relative">
      <div className="absolute inset-0 w-full h-full">
        <Image
          src={pic}
          alt="AI Background Animation"
          fill
          style={{objectFit: "cover"}}
        />
      </div>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-500/50 to-blue-500/50 p-4 relative">
        <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md text-center">
          <h1 className="text-xl font-bold mb-4">{quizData[currentQuestionIndex].question}</h1>
          <div className="flex flex-col space-y-2">
            {quizData[currentQuestionIndex].options.map((option, index) => (
              <button
                key={option}
                className={`p-2 border rounded transition-all duration-200 ${
                  selectedAnswer === option ? 'bg-blue-500 text-white scale-105' : 'bg-gray-200 hover:bg-gray-300'
                }`}
                onClick={() => setSelectedAnswer(option)}
              >
                {optionLabels[index]}. {option}
              </button>
            ))}
          </div>
          <button
            onClick={handleSubmit}
            className="mt-4 w-full bg-green-500 text-white p-2 rounded hover:bg-green-600 transition-all duration-200"
          >
            Submit
          </button>
          {showTryAgain && (
            <button
              onClick={() => {
                setSelectedAnswer(null);
                setShowTryAgain(false);
              }}
              className="mt-2 w-full bg-red-500 text-white p-2 rounded hover:bg-red-600 transition-all duration-200"
            >
              Try Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
