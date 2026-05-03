# Quiz App Project

This project is a quiz application built with React, Vite, and Tailwind CSS. It is designed to fetch quiz questions from an external API and display them in an interactive quiz format.

## Project Overview

- **Framework:** React
- **Build tool:** Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router
- **Folder structure:**
  - `src/` contains the application source code
  - `public/` contains static assets
  - `package.json` manages dependencies and scripts
  - `vite.config.js` configures the Vite build

## Features

- Fetches quiz questions from an external quiz API
- Shows question text and multiple-choice answer options
- Tracks the selected answers per question
- Calculates and displays the user's score
- Includes a timer that can be started and stopped
- Provides quiz reset / reload functionality
- Displays loading and error states

## API Integration

The project integrates with the QuizAPI service using the following endpoint:

- `https://old.quizapi.io/api/v1/questions?apiKey=YOUR_API_KEY&limit=10`


The API fetch flow is implemented in `src/Components/QuizUI.jsx`.

### How it works

1. On component mount, the app makes a GET request to the QuizAPI endpoint.
2. The request returns an array of quiz question objects.
3. The app validates the response and stores the questions in the component state.
4. Each question object contains:
   - `question`
   - `answers`
   - `correct_answers`
   - `multiple_correct_answers`
5. The UI renders the question text and answer buttons.
6. When a user selects an answer, the selection is stored and used to calculate the score.

### Example request

```js
fetch('https://old.quizapi.io/api/v1/questions?apiKey=i8UVFYgFeefDTeq8L1M83CisKcxhNCG6Ede15ABD&limit=10')
```

### Error handling

- If the API request fails, the user sees an error message.
- If the response contains no questions, the app displays a "No questions found" state.

## Usage

- Install dependencies: `npm install`
- Start development server: `npm run dev`
- Build for production: `npm run build`

## Notes

- The API key used is specific to the QuizAPI integration.
- Keep API keys secure when deploying to production.
- For production apps, move the key to environment variables rather than hardcoding it in source files.
