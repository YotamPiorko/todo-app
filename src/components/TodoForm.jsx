import { useState } from "react";

function TodoForm({ onAdd }) {
  const [text, setText] = useState("");

  function handleChange(event) {
    setText(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const cleanText = text.trim();

    if (cleanText === "") {
      return;
    }

    onAdd(cleanText);
    setText("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        className="todo-input"
        type="text"
        placeholder="Add a new task..."
        value={text}
        onChange={handleChange}
      />
      <button className="btn btn-primary" type="submit">
        Add
      </button>
    </form>
  );
}

export default TodoForm;