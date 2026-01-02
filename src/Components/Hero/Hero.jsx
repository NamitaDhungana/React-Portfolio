import React from "react";
import "./Hero.css";
import MyImage from '../../assets/MyImage.png'

export const Hero = () => {
  return (
   <div className="hero">
    <img src={MyImage} alt="" />
    <h1><span>Hi, I'm Namita</span></h1>
    <p>
         I'm a frontend designer with 1 year of experience.
          Reach out if you'd like to learn more!
    </p>
    <div className="hero-action">
        <div className="hero-connect">Connect with me</div>
        <div className="hero-resume">My resume</div>
    </div>
   </div>
  );
};


