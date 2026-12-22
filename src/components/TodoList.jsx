import TodoItem from "./TodoItem";

function TodoList({ tasks, onDelete, onToggle, onEdit }) {
  if (tasks.length === 0) {
    return <p className="empty-message">No tasks yet. Add your first one above!</p>;
  }

  return (
    <ul className="todo-list">
      {tasks.map(function (task) {
        return (
          <TodoItem
            key={task.id}
            id={task.id}
            text={task.text}
            completed={task.completed}
            onDelete={onDelete}
            onToggle={onToggle}
            onEdit={onEdit}
          />
        );
      })}
    </ul>
  );
}

export default TodoList;