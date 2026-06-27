import { useState } from 'react';
import './App.css'
import ToDoApp from './components/ToDoApp';

function App() {
  const [count, setCount] = useState(0);
  const [isShow, setIsShow] = useState(true);
  const [userInput, setUserInput] = useState("")
  

  const increaseCount = () =>{
    // setCount(count+1);
    setCount((prev)=>prev +1);
  }

  return (
    <>
    <ToDoApp />
    

  
    <div>
     

    </div>


    </>
  )
}

export default App
