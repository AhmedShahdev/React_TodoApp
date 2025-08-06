import { useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([]);
  const [currentItem, setcurrentItem] = useState("");

  // Add todo item function
  const addTodoItem = (e) => {
    e.preventDefault()
    const currentTodos = [...todos];
    setTodos([
      ...currentTodos,
      {
        id: currentTodos.length,
        name: currentItem,
      }
    ]);
    setcurrentItem
  };
  
  // delete todo item function
  const deleteTodoitem = (idToDelete) => {
    const updatedTools = todos.filter(todo => todo.id !== idToDelete);
    setTodos(updatedTools)
  }

  return (
    <>
      <h1>To-do Application</h1>
      <div className='todo-box'>
        <ul>
          {
            todos.map((todo, idx) => {
              return (
                <li key={idx}>
                  <p>{todo.name}</p>
                  <button onClick={()=> deleteTodoitem(todo.id)}>Delete</button>
                </li>
              )
            })
          }
        </ul>
      </div>
      <div className='todo-generator'>
        <form onSubmit={addTodoItem}>
          <input
            value={currentItem}
            onChange={(e) => setcurrentItem(e.target.value)}
            type="text" placeholder='Add your task here' />
          <input type="submit" value="Add Todo" />
        </form>
      </div>
    </>
  )
}

export default App
