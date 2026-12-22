import { useState } from "react";

function TodoItem({ id, text, completed, onDelete, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(text);

  function handleToggle() {
    onToggle(id);
  }

  function handleDelete() {
    onDelete(id);
  }

  function handleEditStart() {
    setEditText(text);
    setIsEditing(true);
  }

  function handleEditChange(event) {
    setEditText(event.target.value);
  }

  function handleSave() {
    const cleanText = editText.trim();

    if (cleanText === "") {
      return;
    }

    onEdit(id, cleanText);
    setIsEditing(false);
  }

  function handleCancel() {
    setIsEditing(false);
  }

  if (isEditing === true) {
    return (
      <li className="todo-item">
        <input
          className="todo-input"
          type="text"
          value={editText}
          onChange={handleEditChange}
        />
        <button className="btn btn-primary" onClick={handleSave}>
          Save
        </button>
        <button className="btn btn-secondary" onClick={handleCancel}>
          Cancel
        </button>
      </li>
    );
  }

  let textClass = "todo-item__text";
  if (completed === true) {
    textClass = "todo-item__text todo-item__text--completed";
  }

  return (
    <li className="todo-item">
      <input type="checkbox" checked={completed} onChange={handleToggle} />
      <span className={textClass}>{text}</span>
      <button className="btn btn-secondary" onClick={handleEditStart}>
        Edit
      </button>
      <button className="btn btn-danger" onClick={handleDelete}>
        Delete
      </button>
    </li>
  );
}

export default TodoItem;