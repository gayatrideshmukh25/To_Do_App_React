import styles from "./AddToDo.module.css";
import { useContext } from "react";
import { todoItemsStore } from "../store/todo-items-store";
import { useState, useRef } from "react";

function AddToDo() {
  const contextObj = useContext(todoItemsStore);
  const handleAddToDo = contextObj.handleAddToDo;

  const todoNameElement = useRef("");
  const todoDateElement = useRef("");

  const handleAddButton = (event) => {
    console.log(event);
    event.preventDefault();
    const ToDoName = todoNameElement.current.value;
    const ToDoDate = todoDateElement.current.value;

    handleAddToDo(ToDoName, ToDoDate);
    todoNameElement.current.value = "";
    todoDateElement.current.value = "";
  };
  return (
    <div className="container">
      <form className="row kg-row" onSubmit={handleAddButton}>
        <div className="col-6">
          <input
            ref={todoNameElement}
            className={styles.inputToDo}
            type="text"
            placeholder="Enter To do here"
          />
        </div>
        <div className="col-4">
          <input
            ref={todoDateElement}
            className={styles.inputToDo}
            type="date"
          />
        </div>
        <div className="col-2">
          <button type="submit" className="btn btn-success kg-button">
            Add
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddToDo;
