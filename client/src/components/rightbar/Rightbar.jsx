import React from "react";
import "./rightbar.css";
import { FaPlus } from "react-icons/fa";

const Rightbar = () => {
  return (
    <div className="rightbar">
      <h4>Group chats</h4>
      <div className="create-group-chat-div">
        <div className="plus-icon-div">
          <FaPlus className="rightbar-plus-icon" />
        </div>
        <span>Create group chat</span>
      </div>
    </div>
  );
};

export default Rightbar;