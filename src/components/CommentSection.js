import React, { useState } from "react";
import axios from "axios";

//Tweet altına yorum yapma ve silme işlemleri
function CommentSection({ tweetId }) {
  const [comment, setComment] = useState("");
  const [commentId, setCommentId] = useState(null);

  const handleComment = async () => {
    const userId = localStorage.getItem("userId");
    if (!userId) return alert("Lütfen giriş yapın.");
    try {
      const res = await axios.post("http://localhost:3000/comment", { content: comment }, { params: { tweetId, userId } });
      alert("Yorum yapıldı!");
      setCommentId(res.data.id);
      setComment("");
    } catch (err) {
      alert("Yorum başarısız: " + err.response.data.message);
    }
  };

  const handleDelete = async () => {
    const userId = localStorage.getItem("userId");
    if (!commentId) return alert("Yorum bulunamadı!");
    try {
      await axios.delete(`http://localhost:3000/comment/${commentId}`, { params: { userId } });
      alert("Yorum silindi!");
      setCommentId(null);
    } catch (err) {
      alert("Silinemedi: " + err.response.data.message);
    }
  };

  return (
    <div style={{ marginLeft: "20px" }}>
      <input
        placeholder="Yorum yaz..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <button onClick={handleComment}>Yorum Yap</button>
      {commentId && <button onClick={handleDelete}>Yorumu Sil</button>}
    </div>
  );
}

export default CommentSection;
