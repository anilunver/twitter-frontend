import axios from "axios";
import { useState } from "react";

function CreateTweet({ onTweetAdded }) {
  const [tweetText, setTweetText] = useState("");

  const handleTweetSubmit = async (e) => {
    e.preventDefault();
    const userId = localStorage.getItem("userId"); // string gelir

    if (!userId) {
      alert("Lütfen önce giriş yapın!");
      return;
    }
    try {
      await axios.post(
        "http://localhost:3000/tweets",
        {
          userId: Number(userId),             // sayı olarak gönder
          content: tweetText
        },
        { headers: { "Content-Type": "application/json" } }
      );

      alert("Tweet başarıyla gönderildi!"); 
      setTweetText("");
      onTweetAdded && onTweetAdded();         // listeyi yenile
    } catch (err) {
      console.error("Tweet gönderilemedi:", err);   
      alert("Tweet gönderilemedi: " + (err.response?.data?.message || "Bilinmeyen hata"));
    }
  };

  return (
    <div>
      <h3>Yeni Tweet At</h3>
      <form onSubmit={handleTweetSubmit}>
        <textarea
          value={tweetText}
          onChange={(e) => setTweetText(e.target.value)}
          placeholder="Tweet içeriği..."
          style={{ width: "250px", height: "60px" }}
        />
        <br />
        <button type="submit">Tweetle</button>
      </form>
    </div>
  );
}

export default CreateTweet;
