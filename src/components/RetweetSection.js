import React from "react";
import axios from "axios";

//Tweet'i retweet etme ve kaldırma işlemleri
function RetweetSection({ tweetId }) {
  const handleRetweet = async () => {
    const userId = localStorage.getItem("userId");
    try {
      await axios.post("http://localhost:3000/retweet", null, { params: { tweetId, userId } });
      alert("Retweet edildi!");
    } catch (err) {
      alert("Retweet hatası: " + err.response.data.message);
    }
  };

  const handleDeleteRetweet = async () => {
    const userId = localStorage.getItem("userId");
    try {
      await axios.delete(`http://localhost:3000/retweet/${tweetId}`, { params: { userId } });
      alert("Retweet silindi!");
    } catch (err) {
      alert("Silme hatası: " + err.response.data.message);
    }
  };

  return (
    <div style={{ marginLeft: "20px" }}>
      <button onClick={handleRetweet}>Retweet Et</button>
      <button onClick={handleDeleteRetweet}>Retweet Sil</button>
    </div>
  );
}

export default RetweetSection;
