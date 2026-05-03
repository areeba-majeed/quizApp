import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Quiz({
  Name,
  subjectname,
  mode,
  score,
  setScore,
  Countsetter,
  QuestionCount,
}) {
  const [questions, setQuestions] = useState([]);
  const [timer, setTimer] = useState(0);
  const [stopStatus, setStopStatus] = useState(false);
  const [newQuiz, setNewQuiz] = useState(false);
  const [submitStatus, setSubmit] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [startstatus, setstartstatus] = useState(false);
  const [error, setError] = useState("");

  const [selectedByQ, setSelectedByQ] = useState({});
  const [revealByQ, setRevealByQ] = useState({});
  const [disabledByQ, setDisabledByQ] = useState({});

  const navigate = useNavigate();
  useEffect(() => {
  const fetchQuizData = async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(
        "https://old.quizapi.io/api/v1/questions?apiKey=i8UVFYgFeefDTeq8L1M83CisKcxhNCG6Ede15ABD&limit=10"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch questions");
      }


      const data = await response.json();
      console.log("Fetched quiz data:", data);
      if (!Array.isArray(data) || data.length === 0) {
        throw new Error("No questions found");
      }

      Countsetter(data.length || 0);
      setQuestions(Array.isArray(data) ? data : []);
      setSelectedByQ({});
      setRevealByQ({});
      setDisabledByQ({});
      setTimer(0);
      setStopStatus(false);
      setSubmit(false);
      setScore(0);
    } catch (err) {
      console.error("Error fetching quiz data:", err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  fetchQuizData();
}, [subjectname, mode, newQuiz]);
  function TimeStarting() {
    setStopStatus(false);
    setstartstatus(true);
  }

  useEffect(() => {
    let interval;

    if (timer >= 600 || submitStatus === true) {
      setTimeout(() => {
        navigate('/dashboard', {
          state: { score, name: Name, total: questions.length }
        });
      }, 2000);
      return;
    }

    if (!stopStatus && startstatus) {
      interval = setInterval(() => setTimer((prev) => prev + 1), 1000);
    }

    return () => clearInterval(interval);
  }, [timer, stopStatus, submitStatus, navigate, score, Name, questions.length, startstatus]);
  useEffect(() => {
    if (questions.length > 0 && Object.keys(selectedByQ).length === questions.length) {
      navigate('/dashboard', {
        state: { score, name: Name, total: questions.length }
      });
    }
  }, [selectedByQ, questions, score, Name, navigate]);

  useEffect(() => {
    let newScore = 0;
    questions.forEach((q) => {
      const selected = selectedByQ[q.id];
      if (selected && q?.correct_answers?.[`${selected}_correct`] === 'true') {
        newScore += 1;
      }
    });
    setScore(newScore);
  }, [selectedByQ, questions, setScore]);

  function handleAttempt(q, answerKey) {
    if (disabledByQ[q.id] || stopStatus || submitStatus) return;
    setSelectedByQ((prev) => ({ ...prev, [q.id]: answerKey }));
    setDisabledByQ((prev) => ({ ...prev, [q.id]: true }));
  }

  function revealCorrect(qid) {
    setRevealByQ((prev) => ({ ...prev, [qid]: true }));
  }

  function correctKeys(q) {
    if (!q?.correct_answers) return [];
    return Object.entries(q.correct_answers)
      .filter(([, v]) => v === 'true')
      .map(([k]) => k.replace('_correct', ''));
  }

  function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  function handleSubmit() {
    setSubmit(true);
    navigate('/dashboard', {
      state: { score, name: Name, total: questions.length }
    });
  }
  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p>Loading questions...</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-purple-200 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/90 backdrop-blur-md shadow-xl rounded-3xl p-6 mb-6">
          <h1 className="text-xl md:text-2xl font-bold text-purple-800 mb-4">
            Quiz Topic: <span className="text-purple-600">{subjectname}</span> |
            Difficulty: <span className="text-purple-600">{mode}</span> |
            Total Questions: <span className="text-purple-600">{QuestionCount}</span> |
            Score: <span className="text-green-600">{score}</span>
            <br />
            Timer: <span className="font-mono">{formatTime(timer)}</span>
          </h1>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={TimeStarting}
              className="px-4 py-2 rounded-lg bg-purple-700 text-white hover:bg-purple-800 shadow transition"
            >
              Start Timer
            </button>
            <button
              onClick={() => setStopStatus(true)}
              className="px-4 py-2 rounded-lg bg-yellow-500 text-white hover:bg-yellow-600 shadow transition"
            >
              Stop Timer
            </button>
            <button
              onClick={handleSubmit}
              disabled={!stopStatus}
              className={`px-4 py-2 rounded-lg shadow transition ${
                stopStatus
                  ? 'bg-green-600 text-white hover:bg-green-700'
                  : 'bg-gray-400 text-gray-100 cursor-not-allowed'
              }`}
            >
              Submit Quiz
            </button>
          </div>
        </div>

        {questions.map((q) => {
          const selected = selectedByQ[q.id];
          const revealed = !!revealByQ[q.id];
          const correctSet = new Set(correctKeys(q));

          return (
            <div key={q.id} className="bg-white/90 backdrop-blur-md shadow-lg rounded-2xl p-6 mb-6">
              <h3 className="font-semibold text-lg mb-4">{q.question}</h3>
              <ul className="space-y-3">
                {q.answers &&
                  Object.entries(q.answers).map(([key, value]) => {
                    if (!value) return null;

                    const isCorrectOpt = correctSet.has(key);
                    const isSelected = selected === key;
                    let optionClasses =
                      'w-full text-left px-4 py-3 rounded-xl border shadow-sm transition';

                    if (revealed && isCorrectOpt) {
                      optionClasses += ' bg-green-100 border-green-400';
                    } else if (revealed && isSelected && !isCorrectOpt) {
                      optionClasses += ' bg-red-100 border-red-400';
                    } else if (!revealed && isSelected) {
                      optionClasses += ' bg-blue-100 border-blue-400';
                    } else {
                      optionClasses += ' bg-white border-gray-300 hover:bg-gray-100';
                    }

                    return (
                      <li key={key}>
                        <button
                          disabled={disabledByQ[q.id] || stopStatus || submitStatus}
                          onClick={() => handleAttempt(q, key)}
                          className={`${optionClasses} ${
                            disabledByQ[q.id] || stopStatus || submitStatus
                              ? 'cursor-not-allowed opacity-70'
                              : 'cursor-pointer'
                          }`}
                        >
                          {value}
                        </button>
                      </li>
                    );
                  })}
              </ul>

              <div className="flex flex-wrap items-center gap-4 mt-4">
                <button
                  onClick={() => revealCorrect(q.id)}
                  className="px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 shadow transition"
                >
                  Check your answer
                </button>

                {revealed && (
                  <p className="text-sm text-gray-700">
                    Correct answer key(s):{' '}
                    <span className="font-semibold">
                      {Array.from(correctSet).join(', ')}
                    </span>
                    {selected && (
                      <>
                        {' — You '}
                        {correctSet.has(selected) ? (
                          <span className="text-green-600 font-medium">
                            got it right ✅
                          </span>
                        ) : (
                          <span className="text-red-600 font-medium">
                            picked the wrong option ❌
                          </span>
                        )}
                      </>
                    )}
                  </p>
                )}
              </div>
            </div>
          );
        })}

        <div className="text-center mt-8">
          <button
            onClick={() => setNewQuiz((prev) => !prev)}
            className="px-6 py-3 rounded-xl bg-indigo-600 text-white text-lg font-medium shadow-md hover:bg-indigo-700 transition"
          >
            Get New Quiz
          </button>
        </div>
      </div>
    </div>
  );
}
