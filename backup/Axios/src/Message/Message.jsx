import React,{useState} from "react";

let Message = ()=>{
    let[Message, setMessage]=useState("Hello");
    let gmhandler=()=>{
        setMessage("GM");
    }
     let gahandler=()=>{
        setMessage("GA");
    }
     let gnhandler=()=>{
        setMessage("GN");
    }

    return <div>
       <h3>Message:{Message}</h3>
       <button onClick={gmhandler}>GM</button>
       <button onClick={gahandler}>GA</button>
       <button onClick={gnhandler}>GN</button>


     </div>
} 
export default Message;