import React from "react";
import axios from "axios";

//Tweet beğenme ve beğeniyi kaldırma işlemleri
function LikeSection({ tweetId }) {
  const handleLike = async () => {
    const userId = localStorage.getItem("userId");
    try {
      await axios.post("http://localhost:3000/like", null, { params: { tweetId, userId } });
      alert("Beğenildi!");
    } catch (err) {
      alert("Beğeni hatası: " + err.response.data.message);
    }
  };

  const handleDislike = async () => {
    const userId = localStorage.getItem("userId");
    try {
      await axios.post("http://localhost:3000/dislike", null, { params: { tweetId, userId } });
      alert("Beğeni kaldırıldı!");
    } catch (err) {
      alert("Dislike hatası: " + err.response.data.message);
    }
  };

  return (
    <div style={{ marginLeft: "20px" }}>
      <button onClick={handleLike}>Beğen</button>
      <button onClick={handleDislike}>Beğeniyi Kaldır</button>
    </div>
  );
}

export default LikeSection;
