import React, { useState } from "react";

// ლექციის განმავლობაში დაწერილი to do მაგალითს დაუმატეთ 
// 1. რომ ცარიელი თუ იქნება ინფუთის მნიშვნელობა არ შექმნას ლისტი (trim მეთოდი გამოიყენეთ)
// 2. conditional rendering დაუმატეთ, რომ სანამ არაფერს არ ჩაწერს ჯერ გამოჩნდეს ტექსტი not found, ხოლო როგორც კი მასივის სიგრძე იქნება 0 -ზე მეტი მაშინ მასივის დადამაპვა აამუშავოს;
export default function ToDoApp() {
    const [todos, setToDos] = useState([ ]);
    const [userInput, setUserInput] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        //პირველი ვერსია
        if (userInput.trim() === ""){
            return 
        }
        //მეორე ვერსია
        // if (userInput.trim().length === 0){
        //     return 
        // }


        const newToDo = {
            id: Math.random(),
            title: userInput
        }
        setToDos(prev => [...prev,newToDo]);
        setUserInput("")
    }
    const handleDelete = (id) =>{
        const filterToDo = todos.filter((item) => item.id  !==id);
        setToDos(filterToDo)

    }
    return (
        <div>
            <h2> To Do App </h2>
            <form onSubmit = {handleSubmit} action="">
                <input 
                type="text" 
                placeholder="to do" 
                onChange={(e) => {
                    setUserInput(e.target.value)
                }}

                value = {userInput}
                />
                <button>Add Item</button>
            </form>
            <ul>
                {todos.length === 0 ?(
                    <p>not found</p>
                ):(
                    todos.map((el) => (
                    <div key={el.id}>
                        <li>{el.title}</li>
                        <button onClick={() => handleDelete(el.id)}>Delete Item</button>
                    </div>))
                )}
            </ul>
        </div>
    )
}
