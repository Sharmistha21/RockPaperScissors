import { useState } from 'react'
import './App.css'

function App() {
  const [playerChoice,setPlayerChoice]=useState("");
  const [compChoice,setCompChoice]=useState("");
  const [result,setResult]=useState("");
  const [playerScore,setPlayerScore]=useState(0);
  const [compScore,setCompScore]=useState(0);

  const choices=["Rock","Paper","Scissors"]

  const handleClick=(choice)=>{
     setPlayerChoice(choice)

     setTimeout(()=>{
      const randomIndex=Math.floor(Math.random()*choices.length)
     const computerChoice=choices[randomIndex];

     setCompChoice(computerChoice)

     if (choice==computerChoice){
       setResult("You draw")
     }else if(
      (choice=="Rock" && computerChoice=="Scissors") || (choice=="Paper" && computerChoice=="Rock") || (choice=="Scissors" && computerChoice=="Paper")
     ){
      setResult("You Win")
      setPlayerScore(prev=>prev+1)
     }else{
      setResult("Computer Wins")
      setCompScore(prev=>prev+1)
     }
     },1000);

      setTimeout(()=>{ if (choice==computerChoice){
       setResult("You draw")
     }else if(
      (choice=="Rock" && computerChoice=="Scissors") || (choice=="Paper" && computerChoice=="Rock") || (choice=="Scissors" && computerChoice=="Paper")
     ){
      setResult("You Win")
      setPlayerScore(prev=>prev+1)
     }else{
      setResult("Computer Wins")
      setCompScore(prev=>prev+1)
     }},1000)
  }



  return (
    <div className="container">
      <div className="buttons">
       <button onClick={()=>{handleClick("Rock")}}>Rock</button>
       <button onClick={()=>{handleClick("Paper")}}>Paper</button>
       <button onClick={()=>{handleClick("Scissors")}}>Scissors</button>
      </div>

      <h2>Your choice: {playerChoice}</h2>
      <h2>Computer Choice: {compChoice}</h2>

      <h2>Result: {result}</h2>

      <h2>Player Score:{playerScore}</h2>
      <h2>Computer Score:{compScore}</h2>

    </div>
  )
}

export default App
