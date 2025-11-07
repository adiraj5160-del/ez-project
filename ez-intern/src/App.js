import React, { useState } from "react";
import './App.css';

const output=function App() {
      const [name,Setname]=useState("");
      const [email,SetEmail]=useState("");
      const [phoneNo,SetPhoneNo]=useState("");
      const [msg,SetMessage]=useState("");
      const [status,SetStatus]=useState("");
      const ValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      
      const handle= async (e)=>{
          e.preventDefault();
  
          if (!name || !email || !phoneNo || !msg) {
              SetStatus(" Please fill all the fields.");
              return;
          }
      
          if (!ValidEmail(email)) {
              SetStatus(" Please enter a valid email.");
              return;
          }    
          const user = { 
            name: name, 
            email: email, 
            phone: phoneNo, 
            message: msg    
        };
          try{
              const res=await fetch("https://vernanbackend.ezlab.in/api/contact-us/",{
                  method: "POST",
                  headers:{"Content-Type": "application/json"},
                  body:JSON.stringify(user),
              });
              const data=await res.json();
              console.log("Result:",res.status,data)
              if(res.ok){
                  SetStatus("Form is submitted");
                  Setname("");
                  SetEmail("");
                  SetPhoneNo("");
                  SetMessage("");
              }
              else{
                  SetStatus(`Form was not submitted:(Status:${res.status})`);
              }
          }
          catch(error){
              console.error("Error while submitting: ",error);
          }
      };
  return (
    <div className="myform">
    <h1>Contact-Us</h1>
    <form onSubmit={handle} className="ContactForm">
        <input type="text" placeholder="Ex:User" value={name} onChange={(e)=> Setname(e.target.value)}/>
        <input type="email" placeholder="Ex:User547@gmail.com" value={email} onChange={(e)=> SetEmail(e.target.value)}/>
        <input type="tel" placeholder="Ex:+91 9318705678" value={phoneNo} onChange={(e)=> SetPhoneNo(e.target.value)}/>
        <textarea placeholder="Type Your Message" value={msg} onChange={(e)=> SetMessage(e.target.value)}></textarea>
        <button className="Prim-btn" type="submit">Submit</button>
    </form>
    <p className="Status">{status}</p>
</div>
  );
};

export default output;
