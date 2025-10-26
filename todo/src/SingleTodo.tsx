import React from "react";
import { Todo } from "./model";
type Props = {
  todo: Todo;
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
};
const SingleTodo: React.FC<Props> = ({ todo, todos, setTodos }: Props) => {
  return (
    <div className="todo">
      <form>
        <span className="todoText">{todo.todo}</span>
        <div>
          <span className="icon">Edit</span>
          <span className="icon">Delete</span>
          <span className="icon">completed</span>
        </div>
      </form>
    </div>
  );
};

export default SingleTodo;
