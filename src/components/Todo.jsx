import React from 'react'
import { useState } from 'react'
import "../styles1.css";
const Todo = () => {
    const[todo,setTodo]=useState([])
    const[input,setInput]=useState('')
  const  handleSubmit=()=>{
        setTodo((todo)=>{
      return todo.concat({
                text:input,
                id:Math.floor(Math.random()*10)
            })
        })
 setInput("");
    }
const removeTodo=(id)=>
    setTodo((todo)=>todo.filter(t=>t.id!=id))


  return (
    <div className="container">
        <input type="text" value={input} placeholder='enter todo' onChange={(e)=>setInput(e.target.value)}></input>
        <button onClick={handleSubmit}>submit</button>
        
        <ul className="todos-list">
            {todo.map(({text, id})=>(
                <li className="todo"  key={id}>
                    <span>{text}</span>
                    <button className="close" onClick={()=>removeTodo(id)}>X</button>
                </li>
            ))}
        </ul>



    </div>
  )
}

export default Todo