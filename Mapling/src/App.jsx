import React from 'react';
import { useState } from 'react';

const App = () => {
  const [todos, setTodos] = useState([{
    title:'Learn React',
    description:'Study the React documentation and build a simple app.',
    isDone:false
  }])


  const handleTodoOnclick= () =>{
    const newArray= [...todos]
    const titlte= document.getElementById('title').value
    const description= document.getElementById('description').value

    newArray.push({
      title: titlte,
      description: description,
      isDone: false
    })
    setTodos(newArray)
  }
  return (
    <div>
      <h1>Mapling</h1>
      <input type="text" placeholder='Enter Todo' id='title'/>
      <input type="text" placeholder='Enter Description' id='description'/>

      <button onClick={handleTodoOnclick}>Add Todo</button>

      {todos.map((todo,index)=>{
        return(
          <div key={index}>
            <h2>{todo.title}</h2>
            <p>{todo.description}</p>
            <p>{todo.isDone ? 'Completed' : 'Pending'}</p>
          </div>
        )
      })}
    </div>
  );
}

export default App;
