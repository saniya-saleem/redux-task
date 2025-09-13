// import React, { useState } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { addTodo, deleteTodo, editTodo } from './todoSlice';

// function App() {
//    const dispatch=useDispatch();
//    const todos=useSelector(state=>state.todos);

//    const [text,setText]=useState("");
//    const [editid,setEditid]=useState(null);

//    const handleChange=(e)=>setText(e.target.value);

//    const  handleSubmit =()=>{
//     if(!text.trim()) return;

//     if(editid){
//      dispatch(editTodo({id:editid,text}))
//      setEditid(null)
//     }
//     else{
//       dispatch(addTodo(text))
//     }
//     setText('')
//    };
//    const handleEdit=(todo)=>{
//     setText(todo.text)
//     setEditid(todo.id)
//   }
//   const handleDelete=(id)=>{
//     dispatch(deleteTodo(id))
//   }
//   return (
//     <div>
//       <h1>todo app</h1>
//       <input value={text} onChange={handleChange} placeholder='enter'/>
//       <button onClick={handleSubmit}>{editid ? 'update':"add"}</button>
//       <ul>
//         {todos.map((todo)=>(
//          <li key={todo.id}>{todo.text}
//          <button onClick={()=>handleEdit(todo)}>edit</button>
//          <button onClick={()=>handleDelete(todo.id)}>Delete</button>
//          </li>
//         ))}
//       </ul>
//     </div>
//   )
// }


// export default App

import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTodo, deleteTodo, editTodo } from './todoSlice';

function App() {
 const dispatch=useDispatch();
 const todos=useSelector(state=>state.todos)

 const [text,setText]=useState('')
 const [editid,setEditid]=useState(null);

 const handleChange=(e)=>{
    setText(e.target.value);
 }
 const handleSubmit=()=>{
    if(!text.trim())return;

    if(editid){
      dispatch(editTodo({id:editid,text}))
      setEditid(null)
    }
    else{
        dispatch(addTodo(text))
    }

    setText('');
}
    const handleEdit=(todo)=>{
        setText(todo.text)
        setEditid(todo.id)
    }
    const handleDelete=(id)=>{
      dispatch(deleteTodo(id))
    }
 
  return (
    <div>
        <h1>todo app</h1>
        <input type='text' value={text} onChange={handleChange} placeholder='enter todo'/>
        <button onClick={handleSubmit}>{editid ?"update":"add" }</button>
        <ul>
            {todos.map((todo)=>(
                <li key={todo.id}>{todo.text}
                <button  onClick={()=>handleEdit(todo)}>edit</button>
                <button onClick={()=>handleDelete(todo.id)}>Delete</button>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default App