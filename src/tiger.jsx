//hooks(useState)
import { useState } from "react"
import './App.css'
import bcbLogo from './chobi/Bangladesh_Logo.svg.png';
export default function Tiger(){
    const[runs,setRuns]=useState(0);
    const[fours,setFours]=useState(0);
    const[sixes,setSixes]=useState(0);
    const[extra,setExtra]=useState(0);
    const handleSingle=()=>{
        const updateSingle=runs+1;
        setRuns(updateSingle);  
    }
    const handleFour=()=>{
        const updateFour=runs+4;
        const countFours=fours+1;
        setRuns(updateFour);
        setFours(countFours);
    }
    const handleSix=()=>{
        const updateSix=runs+6;
        const countSixes=sixes+1;
        setRuns(updateSix);
        setSixes(countSixes);    
    }
    const handleExtra=()=>{
        const updateExtra=extra+1;
        setExtra(updateExtra);
    }
    return(
        <div className="count-div">
        <img src={bcbLogo} alt="Bangladesh Cricket Board Logo" width="150" />
        <h2>বাংলাদেশ</h2>
        <h1><b>Score:{runs}</b></h1>
        <h2><b>extra:{extra}</b></h2>
          <div className="tiger-btn">
            <button onClick={handleSingle} className="btn">Singles</button>
            <button onClick={handleFour} className="btn">Fours({fours})</button>
            <button onClick={handleSix} className="btn">Sixes({sixes})</button>
            <button onClick={handleExtra} className="btn">Extra</button>
            </div>
        </div>
    )
}