import { useContext } from "react";
import ToDo from "./ToDo";
import { todoItemsStore } from "../store/todo-items-store";
function ToDoItems() {
  const contextObj = useContext(todoItemsStore);
  const ToDoItem = contextObj.ToDoItem;
  const onDeleteToDo = contextObj.onDeleteToDo;
  return (
    <div className="items">
      {ToDoItem.map((item) => (
        <ToDo
          onDeleteToDo={onDeleteToDo}
          key={item.ToDoName}
          ToDoName={item.ToDoName}
          ToDoDate={item.ToDoDate}
        ></ToDo>
      ))}
    </div>
  );
}

export default ToDoItems;
