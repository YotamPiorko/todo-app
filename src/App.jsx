import { useState, useEffect } from "react";
import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import ToDoFooter from "./components/ToDoFooter";

function loadTasks() {
  const savedText = localStorage.getItem("tasks");

  if (savedText === null) {
    return [];
  }

  return JSON.parse(savedText);
}

function App() {
  const [tasks, setTasks] = useState(loadTasks);

  useEffect(
    function () {
      const textToSave = JSON.stringify(tasks);
      localStorage.setItem("tasks", textToSave);
    },
    [tasks]
  );

  function addTask(text) {
    const newTask = {
      id: crypto.randomUUID(),
      text: text,
      completed: false,
    };

    const newTasks = [...tasks, newTask];
    setTasks(newTasks);
  }

  function deleteTask(idToDelete) {
    const remainingTasks = tasks.filter(function (task) {
      if (task.id === idToDelete) {
        return false;
      }
      return true;
    });

    setTasks(remainingTasks);
  }

  function toggleTask(idToToggle) {
    const updatedTasks = tasks.map(function (task) {
      if (task.id === idToToggle) {
        let newCompleted;
        if (task.completed === true) {
          newCompleted = false;
        } else {
          newCompleted = true;
        }

        return {
          id: task.id,
          text: task.text,
          completed: newCompleted,
        };
      }

      return task;
    });

    setTasks(updatedTasks);
  }

  function editTask(idToEdit, newText) {
    const updatedTasks = tasks.map(function (task) {
      if (task.id === idToEdit) {
        return {
          id: task.id,
          text: newText,
          completed: task.completed,
        };
      }

      return task;
    });

    setTasks(updatedTasks);
  }

  function clearCompleted() {
    const remainingTasks = tasks.filter(function (task) {
      if (task.completed === true) {
        return false;
      }
      return true;
    });

    setTasks(remainingTasks);
  }

  const remainingCount = tasks.filter(function (task) {
    return task.completed === false;
  }).length;

  const completedCount = tasks.filter(function (task) {
    return task.completed === true;
  }).length;

  return (
    <div className="app">
      <Header />
      <TodoForm onAdd={addTask} />
      <TodoList
        tasks={tasks}
        onDelete={deleteTask}
        onToggle={toggleTask}
        onEdit={editTask}
      />
      <TodoFooter
        remainingCount={remainingCount}
        completedCount={completedCount}
        onClearCompleted={clearCompleted}
      />
    </div>
  );
}

export default App;