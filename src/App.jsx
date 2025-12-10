import AddToDo from "./componants/AddToDo";
import AppName from "./componants/AppName";
import ToDoItems from "./componants/ToDoItems";
import Container from "./componants/Container";
import Empty from "./componants/Empty";
import { todoItemsStore } from "./store/todo-items-store";
import "./App.css";
import { useState, useReducer } from "react";

function App() {
  // useState to update state of array
  let [ToDoItem, setNewToDoItems] = useState([]);

  // function update from prvious state

  const handleAddToDo = (ToDoName, ToDoDate) => {
    setNewToDoItems((currValue) => {
      return [...currValue, { ToDoName: ToDoName, ToDoDate: ToDoDate }];
    });
  };

  const onDeleteToDo = (ToDoName) => {
    console.log("deleting", ToDoName);
    setNewToDoItems(ToDoItem.filter((item) => item.ToDoName !== ToDoName));
    console.log(ToDoItem);
  };

  return (
    <todoItemsStore.Provider
      value={{
        ToDoItem,
        handleAddToDo: handleAddToDo,
        onDeleteToDo: onDeleteToDo,
      }}
    >
      <center className="content_to_do">
        <AppName />
        <Container>
          <AddToDo />
          <Empty></Empty>
          <ToDoItems></ToDoItems>
        </Container>
      </center>
    </todoItemsStore.Provider>
  );
}

export default App;
