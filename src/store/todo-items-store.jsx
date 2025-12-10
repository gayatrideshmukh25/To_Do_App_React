import { createContext, useReducer } from "react";
export const todoItemsStore = createContext({
  ToDoItem: [],
  handleAddToDo: () => {},
  onDeleteToDo: () => {},
});

// export const toDoItemsReducer = (currState, action) => {
//   let ToDoItem = currState;
//   if (action.type === "ADD_ITEM") {
//     ToDoItem = [
//       ...ToDoItem,
//       { ToDoName: action.payload.ToDoName, ToDoDate: action.payload.ToDoDate },
//     ];
//   } else if (action.type === "DELETE_ITEM") {
//     ToDoItem = ToDoItem.filter(
//       (item) => item.ToDoName !== action.payload.ToDoName
//     );
//   }
//   return ToDoItem;
// };

// export const ToDoItemsContextProvider = (props) => {
//   const [ToDoItem, dispatchToDOItems] = useReducer(toDoItemsReducer, []);

//   const handleAddToDo = (ToDoName, ToDoDate) => {
//     const addItemAction = {
//       type: "ADD_ITEM",
//       payload: {
//         ToDoName,
//         ToDoDate,
//       },
//     };
//     dispatchToDOItems(addItemAction);
//   };
//   const onDeleteToDo = (ToDoName) => {
//     const deleteItemAction = {
//       type: "DELETE_ITEM",
//       payload: {
//         ToDoName,
//       },
//     };
//     dispatchToDOItems(deleteItemAction);
//   };
//   return (
//     <todoItemsStore.Provider
//       value={{
//         ToDoItem,
//         handleAddToDo: handleAddToDo,
//         onDeleteToDo: onDeleteToDo,
//       }}
//     >
//       {props.children}
//     </todoItemsStore.Provider>
//   );
// };
