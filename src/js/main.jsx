import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"


// index.css'
import '../styles/index.css'



// components
import Contador from './components/Contador';


let counter = 0;

setInterval(function(){

const four = Math.floor(counter/1000);
const three = Math.floor(counter/100);
const two = Math.floor(counter/10);
const one = Math.floor(counter/1);

counter ++

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Contador num1={one} num2={two} num3={three} num4={four}/>
  </React.StrictMode>,
);
},1000)

// let secondsUnits = seconds % 10;
//   let secondsTens = Math.floor(seconds / 10) % 6;

//   let minutesUnits = Math.floor(seconds / 60) % 10;
//   let minutesTens = Math.floor(seconds / 600) % 6;

//   let hoursUnits = Math.floor(seconds / 3600) % 10;
//   let hoursTens = Math.floor(seconds / 36000) % 10;