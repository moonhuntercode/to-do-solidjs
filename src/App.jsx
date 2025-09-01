import { createEffect, createSignal, For, Show } from 'solid-js'
import solidLogo from './assets/solid.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  createEffect(()=>{
    const storedTodos=localStorage.getItem('todos')
    if(storedTodos){
      setTodos(JSON.parse(storedTodos))
    }
  })
  const [count, setCount] = createSignal(0)
  const [todos,setTodos]= createSignal([
    "Learn SolidJS",
  ])
  const addTodo=(todo)=>{
    setTodos([...todos(),todo])
  createEffect(()=>{
    saveTodos(todos())
  })  
  }
  // 
  const saveTodos=(todos)=>{
    localStorage.setItem('todos',JSON.stringify(todos))
  }
const updateWindow=()=>window.location.reload()
  return (
    <>
      <section id="todo-container">
        <main>
          <h1>Todo List</h1>
          <input
            onKeyUp={(e) =>
              e.key === "Enter" &&
              addTodo(e.currentTarget.value) &&
              (e.currentTarget.value = "")
            }
            type="text"
            name="new-todo"
            placeholder="what needs to be done?"
            id="new-todo"
          />
        </main>
        <Show when={todos().length > 0}>
          <ul id="todo-list">
            <For each={todos()} fallback={<li>Loading todos...</li>}>
              {(todo) => <li>{todo}</li>}
            </For>
          </ul>
        </Show>
        <button onClick={updateWindow}>reload page</button>
      </section>
      <section id="logo-container">
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} class="logo" alt="Vite logo" />
        </a>
        <a href="https://solidjs.com" target="_blank">
          <img src={solidLogo} class="logo solid" alt="Solid logo" />
        </a>
      </section>
    </>
  );
}

export default App
