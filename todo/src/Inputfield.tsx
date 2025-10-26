import React from "react";

interface Props {
  todo: string;
  setTodo: React.Dispatch<React.SetStateAction<string>>;
  handleAdd: (e: React.FormEvent) => void;
}
const Inputfield: React.FC<Props> = ({ todo, setTodo, handleAdd }) => {
  return (
    <form onSubmit={(e) => handleAdd(e)} className="input">
      <input
        type="input"
        placeholder="Enter a task"
        className="inputfield"
        value={todo}
        onChange={(e) => {
          setTodo(e.target.value);
        }}
      />
      <button className="inputbutton" type="submit">
        Go
      </button>
    </form>
  );
};

export default Inputfield;
