import React, { useEffect, useState } from "react";
import axios from "axios";

function TweetList() {
  const [tweets, setTweets] = useState([]);
  const [newComment, setNewComment] = useState({});
  const [activeCommentBox, setActiveCommentBox] = useState(null);
  const [activeReplyBox, setActiveReplyBox] = useState(null);
  const [activeEditBox, setActiveEditBox] = useState(null); //Düzenleme kutusu
  const userId = localStorage.getItem("userId");

  // Tweetleri + yorumları getir
  const fetchTweets = async () => {
    try {
      const res = await axios.get("http://localhost:3000/tweets");
      const tweetsWithComments = await Promise.all(
        res.data.map(async (tweet) => {
          const commentRes = await axios.get(
            `http://localhost:3000/tweets/${tweet.id}/comments`
          );
          return { ...tweet, comments: commentRes.data };
        })
      );
      setTweets(tweetsWithComments);
    } catch (err) {
      console.error("Tweetler alınamadı:", err);
    }
  };

  //Beğeni işlemi
  const handleLike = async (tweetId) => {
    try {
      const res = await axios.post(
        `http://localhost:3000/tweets/${tweetId}/like?userId=${userId}`
      );
      setTweets((prev) =>
        prev.map((t) => (t.id === tweetId ? res.data : t))
      );
    } catch (err) {
      console.error("Beğeni hatası:", err);
    }
  };

  //Retweet işlemi
  const handleRetweet = async (tweetId) => {
    try {
      const res = await axios.post(
        `http://localhost:3000/tweets/${tweetId}/retweet?userId=${userId}`
      );
      setTweets((prev) =>
        prev.map((t) => (t.id === tweetId ? res.data : t))
      );
    } catch (err) {
      console.error("Retweet hatası:", err);
    }
  };

  //Tweet altı yorum kutusunu aç/kapat
  const toggleCommentBox = (tweetId) => {
    setActiveCommentBox((prev) => (prev === tweetId ? null : tweetId));
  };

  //Yorum ekle
  const handleAddComment = async (tweetId) => {
    const content = newComment[tweetId];
    if (!content || content.trim() === "") return;

    try {
      await axios.post(
        `http://localhost:3000/tweets/${tweetId}/comment?userId=${userId}`,
        content,
        { headers: { "Content-Type": "text/plain" } }
      );
      setNewComment({ ...newComment, [tweetId]: "" });
      fetchTweets();
    } catch (err) {
      console.error("Yorum eklenemedi:", err);
    }
  };

  //Yanıt kutusunu aç/kapat
  const toggleReplyBox = (commentId) => {
    setActiveReplyBox((prev) => (prev === commentId ? null : commentId));
  };

  //Yorum düzenleme kutusunu aç/kapat
  const toggleEditBox = (commentId, currentContent) => {
    setActiveEditBox((prev) => (prev === commentId ? null : commentId));
    setNewComment({ ...newComment, [commentId]: currentContent });
  };

  //Yorumlara yanıt ekle
  const handleAddReply = async (tweetId, commentId) => {
    const content = newComment[commentId];
    if (!content || content.trim() === "") return;

    try {
      await axios.post(
        `http://localhost:3000/tweets/${tweetId}/comment/${commentId}/reply?userId=${userId}`,
        content,
        { headers: { "Content-Type": "text/plain" } }
      );
      setNewComment({ ...newComment, [commentId]: "" });
      fetchTweets();
    } catch (err) {
      console.error("Yanıt eklenemedi:", err);
    }
  };

  //Yorum düzenleme işlemi
  const handleEditComment = async (commentId) => {
    const content = newComment[commentId];
    if (!content || content.trim() === "") return;

    try {
      await axios.put(
        `http://localhost:3000/comment/${commentId}?userId=${userId}`,
        content,
        { headers: { "Content-Type": "text/plain" } }
      );
      setActiveEditBox(null);
      fetchTweets();
    } catch (err) {
      console.error("Yorum güncellenemedi:", err);
    }
  };

  //Yorum silme işlemi
  const handleDeleteComment = async (commentId) => {
    try {
      await axios.delete(
        `http://localhost:3000/comment/${commentId}?userId=${userId}`
      );
      fetchTweets();
    } catch (err) {
      console.error("Yorum silinemedi:", err);
      alert("Bu yorumu yalnızca yorum sahibi veya tweet sahibi silebilir!");
    }
  };

  //İlk yüklemede tweetleri getir
  useEffect(() => {
    fetchTweets();
  }, []);

  //Recursive yorum render fonksiyonu
  const renderComments = (comments, level = 0, tweetId, tweetOwnerId) => {
    if (!comments || comments.length === 0) return null;
    return (
      <ul style={{ listStyle: "none", paddingLeft: 0 }}>
        {comments.map((comment) => (
          <li key={comment.id} style={{ marginTop: "10px", textAlign: "center" }}>
            <div
              style={{
                display: "inline-block",
                textAlign: "left",
                backgroundColor: "#fff",
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "8px 12px",
                marginLeft: `${level * 40}px`,
                width: "50%",
              }}
            >
              <b>{comment.user.name}</b>:{" "}
              {activeEditBox === comment.id ? (
                <input
                  type="text"
                  value={newComment[comment.id] || ""}
                  onChange={(e) =>
                    setNewComment({
                      ...newComment,
                      [comment.id]: e.target.value,
                    })
                  }
                  style={{
                    padding: "5px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                    width: "70%",
                  }}
                />
              ) : (
                comment.content
              )}

              {/*Yanıtla butonu */}
              <button
                onClick={() => toggleReplyBox(comment.id)}
                style={{
                  marginLeft: "10px",
                  fontSize: "12px",
                  cursor: "pointer",
                  border: "none",
                  background: "#f5f5f5",
                  borderRadius: "4px",
                }}
              >
                Yanıtla
              </button>

              {/*Düzenle butonu sadece yorum sahibine */}
              {Number(comment.user.id) === Number(userId) && (
                <>
                  {activeEditBox === comment.id ? (
                    <button
                      onClick={() => handleEditComment(comment.id)}
                      style={{
                        marginLeft: "8px",
                        fontSize: "12px",
                        border: "none",
                        background: "#d1f5d3",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                    >
                      Kaydet
                    </button>
                  ) : (
                    <button
                      onClick={() => toggleEditBox(comment.id, comment.content)}
                      style={{
                        marginLeft: "8px",
                        fontSize: "12px",
                        border: "none",
                        background: "#f0f0f0",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                    >
                      Düzenle
                    </button>
                  )}
                </>
              )}

              {/*Sil butonu - yorum sahibi veya tweet sahibi */}
              {(Number(comment.user.id) === Number(userId) ||
                Number(tweetOwnerId) === Number(userId)) && (
                <button
                  onClick={() => handleDeleteComment(comment.id)}
                  style={{
                    marginLeft: "8px",
                    fontSize: "12px",
                    border: "none",
                    background: "#ffe6e6",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Sil
                </button>
              )}

              {/*Alt yanıtlar */}
              {comment.replies && comment.replies.length > 0 && (
                <div style={{ marginTop: "10px" }}>
                  {renderComments(comment.replies, level + 1, tweetId, tweetOwnerId)}
                </div>
              )}

              {/*Yanıt kutusu */}
              {activeReplyBox === comment.id && (
                <div style={{ marginTop: "5px", marginLeft: "20px" }}>
                  <input
                    type="text"
                    placeholder="Yanıt yaz..."
                    value={newComment[comment.id] || ""}
                    onChange={(e) =>
                      setNewComment({
                        ...newComment,
                        [comment.id]: e.target.value,
                      })
                    }
                    style={{
                      padding: "5px",
                      width: "60%",
                      border: "1px solid #ccc",
                      borderRadius: "4px",
                    }}
                  />
                  <button
                    onClick={() => handleAddReply(tweetId, comment.id)}
                    style={{
                      marginLeft: "5px",
                      padding: "5px 10px",
                      cursor: "pointer",
                    }}
                  >
                    Gönder
                  </button>
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h3>Tüm Tweetler</h3>
      {tweets.length === 0 ? (
        <p>Henüz tweet yok.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {tweets.map((tweet) => (
            <li key={tweet.id} style={{ marginBottom: "25px" }}>
              <b>{tweet.user.name}</b>: {tweet.content}
              <br />
              <div style={{ marginTop: "6px" }}>
                <button onClick={() => handleLike(tweet.id)}>❤️ {tweet.likes}</button> 
                <button
                  onClick={() => handleRetweet(tweet.id)}
                  style={{ marginLeft: "10px" }}
                >
                  🔁 {tweet.retweets}
                </button>
                <button
                  onClick={() => toggleCommentBox(tweet.id)}
                  style={{ marginLeft: "10px" }}
                >
                  💬 {tweet.comments ? tweet.comments.length : 0}
                </button>
              </div>

              {activeCommentBox === tweet.id && (
                <div style={{ marginTop: "15px" }}>
                  <input
                    type="text"
                    placeholder="Yorum yaz..."
                    value={newComment[tweet.id] || ""}
                    onChange={(e) =>
                      setNewComment({
                        ...newComment,
                        [tweet.id]: e.target.value,
                      })
                    }
                    style={{
                      padding: "6px",
                      width: "50%",
                      border: "1px solid #ccc",
                      borderRadius: "4px",
                    }}
                  />
                  <button
                    onClick={() => handleAddComment(tweet.id)}
                    style={{
                      marginLeft: "5px",
                      padding: "6px 10px",
                      cursor: "pointer",
                    }}
                  >
                    Gönder
                  </button>

                  {tweet.comments && tweet.comments.length > 0 && (
                    <div style={{ marginTop: "15px" }}>
                      <h5>Yorumlar:</h5>
                      {renderComments(
                        tweet.comments.filter((c) => !c.parent_id),
                        0,
                        tweet.id,
                        tweet.user.id // tweet sahibini alıyoruz
                      )}
                    </div>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TweetList;
