import { useState } from 'react';
import './App.css';
import Head from './Components/Header';
import { useRoutes } from 'react-router-dom';
import Homepage from './Components/Homepage';
import Login from './Components/Login';
import Signup from './Components/Signup';
import Setup from './Components/Setup';
import Quiz from './Components/QuizUI';
import ScoreCard from './Components/Dashboard';

function App() {
  const [isLogin, setLogin] = useState(false);
  const [isSignup, setSignup] = useState(false);
  const [Name, setName] = useState('');
  const [Password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [subjectname, setSubjectName] = useState('');
  const [mode, setMode] = useState('');
  const [score, setScore] = useState(0);
  const [StorageStatus,setStoragestatus]=useState(false)
  const [LoginStorageStatus,setLoginStorageStatus]=useState(false)
const [LoginName,setLoginName]=useState('')
const [QuestionCount,setCount]=useState(0)

function handleLogout() {
  // remove the current user from localStorage
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  let savedUsers = JSON.parse(localStorage.getItem("Users")) || [];

  if (currentUser) {
    savedUsers = savedUsers.filter(u => u.name !== currentUser.name);
    localStorage.setItem("Users", JSON.stringify(savedUsers));
  }

  localStorage.removeItem("currentUser");
  setLogin(false); 
  setSignup(false); 
  setName('');      
  setPassword('');
  setLoginName('');
  setMode('')
  setSubjectName('')
  console.log('User logged out, data removed');
}


function Countsetter(newCount){
  setCount(newCount)
}
  // setters
 
  function LoginNameSetter(e) {
  setLoginName(e.target.value); // no check here
}

 function Namesetter(e) {
  setName(e.target.value); // no check here
}
  function Passwordsetter(e) { setPassword(e.target.value); }
  function confirmationSetter(e) { setConfirmPassword(e.target.value); }
  function subjectsetter(e) { setSubjectName(e.target.value); }
  function modeSetter(e) { setMode(e.target.value); }
  function Loginsetter() { 
    setLogin(true); 
    setSignup(false); 
  }
  function Signupsetter() { 
    setSignup(true); 
    setLogin(true); 
  }
  function setScoreHandler(newScore) { setScore(newScore); }

  const routes = useRoutes([
    { path: '/', element: <Homepage isLogin={isLogin} isSignup={isSignup} /> },
    { path: '/home', element: <Homepage isLogin={isLogin} isSignup={isSignup} /> },
    
    { 
      path: '/login', 
      element: (
        <Login 
          LoginName={LoginName} 
          LoginNameSetter={LoginNameSetter}
          Password={Password}
          Passwordsetter={Passwordsetter}
          Loginsetter={Loginsetter}
          LoginStorageStatus={LoginStorageStatus}
        />
      ) 
    },
    { 
      path: '/signup', 
      element: (
        <Signup 
          Name={Name} 
          Namesetter={Namesetter}
          Password={Password}
          Passwordsetter={Passwordsetter}
          confirmPassword={confirmPassword}
          setConfirmation={confirmationSetter}
          Signupsetter={Signupsetter}
          Storagestatus={StorageStatus}
        />
      ) 
    },
    { 
      path: '/setup', 
      element: (
        <Setup 
          subjectname={subjectname}
          subjectsetter={subjectsetter}
          mode={mode}
          setMode={modeSetter}
          Name={Name}
        />
      ) 
    },
    { 
      path: '/quiz', 
      element: (
        <Quiz 
          Name={Name}
          subjectname={subjectname}
          mode={mode}
          score={score}
          setScore={setScoreHandler}
            Countsetter={Countsetter}
  QuestionCount={QuestionCount}
        />
      ) 
    },
    { 
      path: '/dashboard', 
     element: <ScoreCard />

    },
  ]);

  return (
    <>
    
<Head 
  isLogin={isLogin}
  isSignup={isSignup}
  handleLogout={handleLogout}
/>
      {routes}
    </>
  );
}

export default App;
