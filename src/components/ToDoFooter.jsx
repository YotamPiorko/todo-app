function TodoFooter({ remainingCount, completedCount, onClearCompleted }) {
  if (remainingCount === 0 && completedCount === 0) {
    return null;
  }

  let label;
  if (remainingCount === 1) {
    label = "1 task left";
  } else {
    label = remainingCount + " tasks left";
  }

  let clearButton = null;
  if (completedCount > 0) {
    clearButton = (
      <button className="btn btn-secondary" onClick={onClearCompleted}>
        Clear completed
      </button>
    );
  }

  return (
    <div className="todo-footer">
      <span>{label}</span>
      {clearButton}
    </div>
  );
}

export default TodoFooter;