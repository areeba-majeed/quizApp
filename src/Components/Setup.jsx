import React, { useId } from "react";
import { Link } from "react-router-dom";

export default function Setup({ subjectname, subjectsetter, mode, setMode, Name }) {
  const subjectsArr = ["React", "SQL", "Html", "Node"];
  const difficultyLevel = ["Easy", "Medium", "Hard"];
  const subjectSelectId = useId();
  const modeSelectId = useId();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-purple-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full">
        
        {/* Left side: Instructions */}
        <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col justify-center">
          <h2 className="text-2xl font-bold text-indigo-700 mb-4">Instructions</h2>
<ul className="space-y-3 text-gray-700">
  <li className="flex items-center gap-2">
    <span>✅</span>
    <span>You can select from <span className="font-semibold">4 topics</span>: React, SQL, Html, Node.</span>
  </li>
  <li className="flex items-center gap-2">
    <span>✅</span>
    <span>Choose one of <span className="font-semibold">3 difficulty levels</span>: Easy, Medium, Hard.</span>
  </li>
  <li className="flex items-center gap-2">
    <span>✅</span>
    <span>Each quiz contains <span className="font-semibold">15-20 questions</span>.</span>
  </li>
  <li className="flex items-center gap-2">
    <span>✅</span>
    <span>You will have <span className="font-semibold text-red-600">10 minutes</span> to complete the quiz.</span>
  </li>

  <li className="flex items-center gap-2">
    <span>✅</span>
    <span>Correct answers give <span className="font-semibold">+1 point</span>, no negative marking.</span>
  </li>
  <li className="flex items-center gap-2">
    <span>🚀</span>
    <span>Try your best and review answers side by side</span>
  </li>
</ul>

        </div>

        {/* Right side: Setup form */}
        <div className="bg-white shadow-lg rounded-2xl p-8">
          <h1 className="text-2xl font-bold text-center text-gray-700 mb-6">
            Setup Quiz
          </h1>

          <div className="mb-4">
            <label
              htmlFor={subjectSelectId}
              className="block text-gray-600 font-medium mb-2"
            >
              Select Topic
            </label>
            <select
              name="subjects"
              id={subjectSelectId}
              value={subjectname}
              onChange={subjectsetter}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="" disabled>
                -- Select a subject --
              </option>
              {subjectsArr.map((subj) => (
                <option key={subj} value={subj}>
                  {subj}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-6">
            <label
              htmlFor={modeSelectId}
              className="block text-gray-600 font-medium mb-2"
            >
              Select Difficulty Mode
            </label>
            <select
              name="mode"
              id={modeSelectId}
              value={mode}
              onChange={setMode}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="" disabled>
                -- Select difficulty --
              </option>
              {difficultyLevel.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          <Link
            to="/quiz"
            className="block w-full text-center bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Submit
          </Link>
        </div>
      </div>
    </div>
  );
}
