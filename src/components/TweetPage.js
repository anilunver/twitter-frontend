import React from "react";
import CreateTweet from "./CreateTweet";
import TweetList from "./TweetList";
import { useNavigate } from "react-router-dom";

function TweetPage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userId");
    navigate("/");
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Twitter API React Arayüzü</h2>
      <button onClick={handleLogout}>Çıkış Yap</button>

      <hr />
      <CreateTweet onTweetAdded={() => window.location.reload()} /> {/* Tweet sonrası yenile */}
      <hr />
      <TweetList />
    </div>
  );
}

export default TweetPage;
