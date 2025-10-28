import React from "react";
import "./feed.css";
import { FaHeart, FaComment, FaShare } from "react-icons/fa";

const PostCard = ({ username, time, text, image, likes, comments }) => {
  return (
    <div className="post-card">
      <div className="post-header">
        <img src="https://i.pravatar.cc/40" alt="user" />
        <div>
          <h4>{username}</h4>
          <p>{time}</p>
        </div>
      </div>

      <div className="post-content">
        <p>{text}</p>
        {image && <img src={image} alt="post" />}
      </div>

      <div className="post-footer">
        <div className="actions">
          <button><FaHeart /> {likes}</button>
          <button><FaComment /> {comments}</button>
          <button><FaShare /></button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;