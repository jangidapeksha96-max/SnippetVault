import { useState } from "react";

function SnippetForm({ setSnippets }) {
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("JavaScript");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newSnippet = {
      id: Date.now(),
      title,
      code,
      language,
    };

    setSnippets((prev) => [newSnippet, ...prev]);

    setTitle("");
    setCode("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Snippet Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <select onChange={(e) => setLanguage(e.target.value)}>
        <option>JavaScript</option>
        <option>Python</option>
        <option>C++</option>
      </select>

      <textarea
        placeholder="Paste your code..."
        value={code}
        onChange={(e) => setCode(e.target.value)}
        rows="5"
        required
      />

      <button type="submit">Add Snippet</button>
    </form>
  );
}

export default SnippetForm;