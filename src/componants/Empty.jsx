import { useContext } from "react";
import { todoItemsStore } from "../store/todo-items-store";
function Empty() {
  const contextObj = useContext(todoItemsStore);
  const ToDoItem = contextObj.ToDoItem;

  return (
    <>
      {ToDoItem.length === 0 && <p>All Works are done , Enjoy Your Day !!</p>}
    </>
  );
}

export default Empty;
