import React from "react";
import "./feed.css";
import CreatePost from "./CreatePost";
import PostCard from "./PostCard";

const Feed = () => {
  return (
    <div className="feed">
      <CreatePost />
      <PostCard
        username="Ayesha Khan"
        time="2h ago"
        text="Loving this new social app design ✨"
        image="https://images.unsplash.com/photo-1517841905240-472988babdf9"
        likes={34}
        comments={12}
      />
      <PostCard
        username="Mohammad Shahnawaz"
        time="5h ago"
        text="Working on my MERN project 💻🔥"
        image="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
        likes={58}
        comments={20}
      />
      <PostCard
        username="Sara Malik"
        time="1d ago"
        text="Weekend vibes 🌿☕"
        image="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
        likes={76}
        comments={18}
      />
    </div>
  );
};

export default Feed;