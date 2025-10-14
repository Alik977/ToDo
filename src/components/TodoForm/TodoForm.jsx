import { useState } from "react";

function TodoForm({ onAddTodo }) {
  const [text, setText] = useState("");
  const [showSpin, setShowSpin] = useState(true)

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddTodo(text);
    setText("");
    setShowSpin(false); 
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="firstinput"
        placeholder="Write your task..."
      />
      <button type="submit">Add</button>

   
      {showSpin && (
        <div className="spin-container">
          <h1 className="spin-text">Write</h1>
        </div>
      )}
    </form>
  );
}

export default TodoForm;
