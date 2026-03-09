import React from "react";

function Blog(){

const blogs = [
  {
    title:"Introduction to React",
    content:"React is a JavaScript library for building UI."
  },
  {
    title:"Machine Learning Basics",
    content:"Machine learning helps systems learn from data."
  }
];

const container = {
  padding:"40px",
  background:"#f8fafc"
};

const card = {
  background:"white",
  padding:"20px",
  margin:"20px",
  borderRadius:"10px",
  boxShadow:"0 3px 8px rgba(0,0,0,0.2)"
};

return(
  <div style={container}>

  <h1>My Blog</h1>

  {blogs.map((blog,index)=>(
    <div key={index} style={card}>
      <h3>{blog.title}</h3>
      <p>{blog.content}</p>
    </div>
  ))}

  </div>
);

}

export default Blog;