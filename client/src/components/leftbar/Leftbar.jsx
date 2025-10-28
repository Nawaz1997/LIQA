import React, { useState } from "react";
import "./leftbar.css";
import {
  FaPlusCircle,
  FaHome,
  FaCompass,
  FaUserFriends,
  FaFacebookMessenger,
  FaBell,
  FaBookmark,
  FaUsers,
  FaCog,
  FaAngleDown,
  FaAngleUp,
  FaVideo,
  FaStore,
  FaRegCalendarCheck,
  FaGift,
  FaFlag,
  FaPlay,
} from "react-icons/fa";
import { FaMeetup } from "react-icons/fa6";

const GradientIcon = ({ Icon, gradientId }) => (
  <svg width="24" height="24" viewBox="0 0 24 24">
    <defs>
      <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={Icon.gradient[0]} />
        <stop offset="100%" stopColor={Icon.gradient[1]} />
      </linearGradient>
    </defs>
    <Icon fill={`url(#${gradientId})`} />
  </svg>
);

// Attach gradients to each icon
FaHome.gradient = ["#00de21ff", "#cf124bff"];
FaCompass.gradient = ["#ff9966", "#ff5e62"];
FaUserFriends.gradient = ["#56ab2f", "#a8e063"];
FaFacebookMessenger.gradient = ["#36d1dc", "#5b86e5"];
FaBell.gradient = ["#ff416c", "#ff4b2b"];
FaBookmark.gradient = ["#f7971e", "#ffd200"];
FaUsers.gradient = ["#11998e", "#38ef7d"];
FaCog.gradient = ["#667eea", "#1db772ff"];
FaPlusCircle.gradient = ["#1bc120ff", "#0072ff"];
FaMeetup.gradient = ["#1bc120ff", "#0072ff"];
FaVideo.gradient = ["#1bc120ff", "#dc3a80ff"];
FaStore.gradient = ["#4a1bc1ff", "#dc3a80ff"];
FaRegCalendarCheck.gradient = ["#4a1bc1ff", "#3adca9ff"];
FaGift.gradient = ["#c17c1bff", "#dc3acfff"];
FaFlag.gradient = ["#1b21c1ff", "#d4dc3aff"];
FaPlay.gradient = ["#c11b1bff", "#8edc3aff"];

const Leftbar = () => {
  const [seeMore, setSeeMore] = useState(false);

  function seeMoreHandler() {
    setSeeMore(!seeMore);
  }

  return (
    <div className="leftbar">
      <div className="leftbar-top">
        <div className="user-profile">
          <img src="/assets/46.png" alt="User" className="profile-pic" />
          <div className="user-info">
            <h4>Mohammad Shahnawaz</h4>
          </div>
        </div>

        <button className="create-btn">
          <FaPlusCircle />
          <span>Create Post</span>
        </button>

        <div className="menu">
          <div className="menu-item">
            <GradientIcon Icon={FaHome} gradientId="grad-home" />
            <span className="menu-item-text">Home</span>
          </div>

          <div className="menu-item">
            <GradientIcon Icon={FaUserFriends} gradientId="grad-friends" />
            <span className="menu-item-text">Friends</span>
          </div>
          <div className="menu-item">
            <GradientIcon Icon={FaUsers} gradientId="grad-groups" />
            <span className="menu-item-text">Groups</span>
          </div>
          <div className="menu-item">
            <GradientIcon Icon={FaMeetup} gradientId="grad-memory" />
            <span className="menu-item-text">Memories</span>
          </div>
          <div className="menu-item">
            <GradientIcon Icon={FaPlay} gradientId="grad-reels" />
            <span className="menu-item-text">Reels</span>
          </div>
          <div className="menu-item">
            <GradientIcon Icon={FaBookmark} gradientId="grad-saved" />
            <span className="menu-item-text">Saved</span>
          </div>

          {seeMore ? (
            <>
              <div className="menu-item">
                <GradientIcon Icon={FaFacebookMessenger} gradientId="grad-message" />
                <span className="menu-item-text">Messages</span>
              </div>
              <div className="menu-item">
                <GradientIcon Icon={FaBell} gradientId="grad-notify" />
                <span className="menu-item-text">Notifications</span>
              </div>
              <div className="menu-item">
                <GradientIcon Icon={FaStore} gradientId="grad-feed" />
                <span className="menu-item-text">Feeds</span>
              </div>
              <div className="menu-item">
                <GradientIcon
                  Icon={FaRegCalendarCheck}
                  gradientId="grad-event"
                />
                <span className="menu-item-text">Events</span>
              </div>
              <div className="menu-item">
                <GradientIcon Icon={FaVideo} gradientId="grad-video" />
                <span className="menu-item-text">Videos</span>
              </div>
              <div className="menu-item">
                <GradientIcon Icon={FaCompass} gradientId="grad-explore" />
                <span className="menu-item-text">Explore</span>
              </div>
              <div className="menu-item">
                <GradientIcon Icon={FaGift} gradientId="grad-birthday" />
                <span className="menu-item-text">Birthday</span>
              </div>
              <div className="menu-item">
                <GradientIcon Icon={FaFlag} gradientId="grad-page" />
                <span className="menu-item-text">Pages</span>
              </div>
              <div className="menu-item">
                <GradientIcon Icon={FaCog} gradientId="grad-settings" />
                <span className="menu-item-text">Settings</span>
              </div>
            </>
          ) : (
            <></>
          )}
          <button className="see-more-btn" onClick={seeMoreHandler}>
            {seeMore ? (
              <>
                {" "}
                <FaAngleUp className="up-down-icon" /> See less{" "}
              </>
            ) : (
              <>
                {" "}
                <FaAngleDown className="up-down-icon" /> See more{" "}
              </>
            )}
          </button>
        </div>
      </div>

      <div className="leftbar-bottom">
        <button className="logout-btn">Logout</button>
      </div>
    </div>
  );
};

export default Leftbar;