// src/App.jsx
import { createEffect, createSignal, For } from "solid-js";

import "./App.css";
import { Footer } from "./components/Footer";

// Dependencias necesarias: Solid.js, ya incluidas.

function App() {
  // 1. Inicializa el signal `todos` con los datos del localStorage o un array vacío.
  // La lógica es que si hay datos guardados, los usa; de lo contrario, empieza desde cero.
  const [todos, setTodos] = createSignal(() => {
    const storedTodos = localStorage.getItem("todos");

    if (storedTodos && storedTodos !== "undefined") {
      try {
        return JSON.parse(storedTodos);
      } catch (error) {
        console.error("Error to parse Json:", error);
        // if error, return empty array for no break the app
        return [];
      }
    }
    return [];
  });

  // 2. Este efecto se ejecuta cada vez que el signal `todos` cambia.
  // Es la forma correcta de sincronizar el estado con el localStorage.
  createEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos()));
  });

  // 3. Función para agregar un nuevo todo.
  const addTodo = (title) => {
    // ⚠️ Evita agregar todos vacíos.
    if (title.trim() === "") return;

    // Creamos un nuevo objeto todo con un ID único.
    const newTodo = {
      id: Date.now(), // 💡 Usar `Date.now()` es una forma simple de crear IDs únicos.
      title,
      completed: false,
    };

    // ✅ CORRECCIÓN ROBUSTA: Utilizamos la función de callback de `setTodos`.
    // SolidJS garantiza que el primer argumento de este callback, `prevTodos`,
    // es un getter para el valor anterior del signal.
    setTodos((prevTodos) => {
      // Por seguridad, si `prevTodos` no es una función, usamos el valor del signal directamente.
      // Esto previene el error 'prevTodos is not a function' en casos de caché corrupta.
      const previousTodos = typeof prevTodos === "function" ? prevTodos() : prevTodos;

      // Aseguramos que el valor es iterable antes de desestructurar.
      if (Array.isArray(previousTodos)) {
        return [...previousTodos, newTodo];
      }

      return [newTodo];
    });
  };

  // 4. Función para eliminar un todo.
  const deleteTodo = (id) => {
    // 🗑️ Usamos `filter` para crear un nuevo array sin el todo con el ID especificado.
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  // 5. Función para marcar un todo como completado.
  const toggleTodo = (id) => {
    // 🔄 Usamos `map` para crear un nuevo array, cambiando el estado `completed` del todo correcto.
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // 6. Manejador para el input.
  const handleInputKeyUp = (e) => {
    if (e.key === "Enter") {
      // ✅ La lógica está separada y es clara.
      addTodo(e.currentTarget.value);
      e.currentTarget.value = ""; // 🧹 Limpiamos el input después de agregar.
    }
  };

  // 7. Renderizado del componente.
  return (
    <>
      <section id="todo-container">
        <main>
          <h1>Lista de Tareas 📝</h1>
          <input
            onKeyUp={handleInputKeyUp}
            type="text"
            name="new-todo"
            placeholder="¿Qué necesitas hacer hoy?"
            id="new-todo"
          />
        </main>
        <ul id="todo-list">
          {/* Usamos el componente `For` para iterar sobre la señal `todos`. */}
          {/* El `fallback` se muestra si el array está vacío. */}
          <For each={todos()} fallback={<p>¡No hay tareas pendientes! 🎉</p>}>
            {(todo) => (
              <li class="todo-item" classList={{ completed: todo.completed }}>
                <label>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onInput={() => toggleTodo(todo.id)}
                  />
                  <span>{todo.title}</span>
                </label>
                <button onClick={() => deleteTodo(todo.id)} class="delete-button-todo">
                  ❌
                </button>
              </li>
            )}
          </For>
        </ul>
      </section>
      <Footer />
    </>
  );
}

export default App;
