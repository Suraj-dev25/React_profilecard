import React from "react";
import "../componets/ProfileCard.css";

const ProfileCard = ({ name, image, children }) => {
  return (
    <div className="card">
      <img src={image} alt={name}></img>

      <h2> {name} </h2>
      <p> {children}</p>
    </div>
  );
};

export default ProfileCard;
