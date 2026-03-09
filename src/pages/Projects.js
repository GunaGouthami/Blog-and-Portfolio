import React from "react";

function Projects(){

const projects = [
  {
    title:"Crop Recommendation System",
    description:"Machine learning model suggesting crops using soil data."
  },
  {
    title:"Iris Classification",
    description:"ML model classifying iris flower species."
  },
  {
    title:"React Blog Portfolio",
    description:"Personal website built with React."
  }
];

const container = {
  padding:"40px",
  background:"#e2e8f0"
};

const card = {
  background:"white",
  padding:"20px",
  margin:"20px",
  borderRadius:"10px",
  boxShadow:"0 5px 10px rgba(0,0,0,0.2)"
};

return(
  <div style={container}>

  <h1>My Projects</h1>

  {projects.map((project,index)=>(
    <div key={index} style={card}>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
    </div>
  ))}

  </div>
);

}

export default Projects;