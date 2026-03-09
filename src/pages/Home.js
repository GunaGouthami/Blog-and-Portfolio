import React from "react";

function Home() {

  const heroStyle = {
    background: "linear-gradient(120deg,#6366f1,#3b82f6)",
    color: "white",
    padding: "120px",
    textAlign: "center"
  };

  return (
    <div style={heroStyle}>
      <h1>Hi, I'm Gouthami</h1>
      <h2> I am a student of Vignan University | Machine Learning Enthusiast</h2>
      <p>Welcome to my portfolio and blog website.</p>
    </div>
  );
}

export default Home;