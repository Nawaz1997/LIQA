import React, { useState } from "react";
import { FaImage, FaVideo, FaSmile, FaUserTag } from "react-icons/fa";
import "./feed.css";

const CreatePost = () => {
  const [postText, setPostText] = useState("");

  const handlePost = () => {
    if (postText.trim()) {
      console.log("Post created:", postText);
      setPostText("");
    } else {
      alert("Please write something before posting!");
    }
  };

  return (
    <div className="createPost">
      {/* Profile + Input */}
      <div className="createPost-top">
        <img
          src="https://i.pravatar.cc/100?img=7"
          alt="profile"
          className="profile-img"
        />
        <input
          type="text"
          placeholder="What's on your mind?"
          value={postText}
          onChange={(e) => setPostText(e.target.value)}
        />
      </div>

      {/* Icons Row */}
      <div className="createPost-actions">
        <div className="action">
          <FaImage className="icon image" />
          <span>Photo</span>
        </div>
        <div className="action">
          <FaVideo className="icon video" />
          <span>Video</span>
        </div>
        <div className="action">
          <FaSmile className="icon emoji" />
          <span>Feeling</span>
        </div>
        <div className="action">
          <FaUserTag className="icon tag" />
          <span>Tag</span>
        </div>
        <button className="postBtn" onClick={handlePost}>
          Post
        </button>
      </div>
    </div>
  );
};

export default CreatePost;