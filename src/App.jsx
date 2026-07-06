import { useState, useEffect } from "react";
import Header from "./Header";
import RegisterForm from "./RegisterForm";
import LoginForm from "./LoginForm.jsx";
import TaskList from "./TaskList.jsx";

function App() {
  // Store the JWT token after login
  const [token, setToken] = useState("");

  // Show a message to the user (success or error)
  const [message, setMessage] = useState("");

  function handleLogout() {
    setToken("");
    setMessage("You have been logged out.");
  }

  return (
    <main>
      <Header loggedIn={token !== ""} onLogout={handleLogout} />

      {message && <p className="message">{message}</p>}

      {token === "" ? (
        <section className="auth-section">
          <RegisterForm setMessage={setMessage} />
          <LoginForm setToken={setToken} setMessage={setMessage} />
        </section>
      ) : (
        <TaskList token={token} setMessage={setMessage} />
      )}
    </main>
  );
}

export default App;