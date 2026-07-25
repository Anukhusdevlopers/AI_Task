import { useState } from "react";
import { createTask } from "../api";

export default function TaskForm({ token, refresh }) {
  const [title, setTitle] = useState("");
  const [inputText, setInputText] = useState("");
  const [operation, setOperation] = useState("uppercase");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createTask({ title, inputText, operation }, token);

    setTitle("");
    setInputText("");

    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />

      <select onChange={(e) => setOperation(e.target.value)}>
        <option value="uppercase">Uppercase</option>
        <option value="lowercase">Lowercase</option>
        <option value="reverse">Reverse</option>
        <option value="wordcount">Word Count</option>
      </select>

      <button type="submit">Create Task</button>
    </form>
  );
}