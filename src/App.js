import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import TweetPage from "./components/TweetPage";

function App() {
  const isLoggedIn = !!localStorage.getItem("userId");

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            isLoggedIn ? (
              <Navigate to="/tweets" />
            ) : (
              <>
                <Register />
                <hr />
                <Login />
              </>
            )
          }
        />
        <Route
          path="/tweets"
          element={isLoggedIn ? <TweetPage /> : <Navigate to="/" />}
        />
      </Routes>
    </Router>
  );
}

export default App;
