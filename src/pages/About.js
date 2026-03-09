import React from "react";

function About(){

  const sectionStyle = {
    padding: "40px",
    background: "#f1f5f9"
  };

  return(
    <div style={sectionStyle}>

      <h1>About Me</h1>

      <p>
      I am a student interested in React, Python,
      and Machine Learning.
      </p>

      <h2>Skills</h2>

      <ul>
        <li>React.js</li>
        <li>JavaScript</li>
        <li>Python</li>
        <li>Machine Learning</li>
      </ul>

    </div>
  );
}

export default About;