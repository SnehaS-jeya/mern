
import { useState } from "react";
import "../../App.css";



export default function StateExample(){
    const [count,Setcount]=useState(0);
    return <>
       <h1> states </h1>
       <h3>Counter {count}</h3>
       <button className="bg-color">Increment</button>

    
    
    </>
    
   
}
