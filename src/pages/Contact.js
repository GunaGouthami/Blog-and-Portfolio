import React from "react";

function Contact(){

const container = {
  padding:"40px",
  background:"#e0f2fe"
};

return(

<div style={container}>

<h1>Contact Me</h1>

<form>

<input type="text" placeholder="Name"/><br/><br/>

<input type="email" placeholder="Email"/><br/><br/>

<textarea placeholder="Message"></textarea><br/><br/>

<button>Send Message</button>

</form>

</div>

);

}

export default Contact;