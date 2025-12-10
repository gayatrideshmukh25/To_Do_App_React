function ToDo({ ToDoName, ToDoDate, onDeleteToDo }) {
  return (
    <div className="row kg-row">
      <div className="col-6">{ToDoName}</div>
      <div className="col-4">{ToDoDate}</div>
      <div className="col-2">
        <button
          onClick={() => onDeleteToDo(ToDoName)}
          type="button"
          className="btn btn-danger kg-button"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
export default ToDo;
