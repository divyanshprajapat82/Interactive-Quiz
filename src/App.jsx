import React, { useState, useEffect } from 'react';
import { questionBank } from './assets/assets';


function App() {
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(300);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  
  useEffect(() => {
    if (timeLeft > 0 && !showResults && !quizSubmitted) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000)
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && !showResults) {
      handleSubmit();
    }
  }, [timeLeft])

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const handleAnswerChange = (questionIndex, optionIndex) => {
    setAnswers((prev) => ({ ...prev, [questionIndex]: optionIndex }));
  };

  const calculateScore = () => {
    let calculatedScore = 0;
    questionBank.forEach((q, index) => {
      if (answers[index] === q.correct) {
        calculatedScore++;
      }
    });
    return calculatedScore;
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    const calculatedScore = calculateScore();
    setScore(calculatedScore);
    setShowResults(true);
    setQuizSubmitted(true);
    if (timeLeft > 0) {
      setTimeLeft(0);
    }
  };

  const total = questionBank.length;

  return (
    <>
      {showResults ?
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
          <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full mx-4">
            <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Quiz Results</h1>
            <h2 className="text-xl text-center text-green-600 mb-4">
              Your Score: {score} out of {questionBank.length}
            </h2>
            <p className="text-center text-gray-700">
              {score === total ? "Excellent! You got everything right!" : (score >= total / 2) ? "Good job! Keep practicing." : "Better luck next time!"}
            </p>
            <button
              onClick={() => window.location.reload()} // Reset quiz
              className="mt-6 w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
            >
              Restart Quiz
            </button>
          </div>
        </div>
        :
        <div className=' bg-gray-100'>
          <header className='sticky top-0 bg-gray-100 px-4 py-1 shadow-md'>
            <div className='flex items-center justify-between'>
              <div>
                <h1 className='text-[20px]'>Quotation: <span className='text-blue-700'>{questionBank.length}</span></h1>
              </div>
              <div className="flex items-center gap-2  p-3 rounded">
                <span className="text-blue-700 font-semibold">Time Remaining: </span>
                <span className="text-[20px]">
                  {minutes === 0 ? "" : minutes + ":"}
                  {seconds >= 0 && seconds <= 9 ? "0" + seconds : seconds}
                </span>
                {timeLeft <= 60 && <span className="text-red-500 ml-2">Hurry up!</span>}
              </div>
            </div>
          </header>
          <div className="min-h-screen  flex items-center justify-center p-4">
            <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl w-full mx-4">
              <h1 className="text-3xl font-bold text-center text-blue-800 mb-7">Welcome to the Interactive Quiz!</h1>

              <form onSubmit={handleSubmit} className="space-y-6">
                {questionBank.map((q, index) => (
                  <div key={index} className="border border-gray-300 p-4  rounded">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">
                      Question {index + 1}: {q.question}
                    </h3>
                    <div className="space-y-2">
                      {q.options.map((option, optIndex) => (
                        <label key={optIndex} onClick={() => handleAnswerChange(index, optIndex)} className={`${answers[index] === optIndex ? 'bg-gray-100' : 'bg-white'} flex items-center p-3 border border-gray-200 rounded cursor-pointer hover:bg-gray-50 transition`}>
                          <span className="mr-4">{optIndex + 1}.</span>
                          <span className="text-gray-700">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}

                <button
                  type="submit"
                  className="w-full bg-green-500 text-white py-3 px-6 rounded font-semibold hover:bg-green-600 disabled:bg-gray-400 transition"
                >
                  Submit Quiz
                </button>
              </form>
            </div>
          </div>
        </div>
      }
    </>
  );
}

export default App;