import { useState, useEffect } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import SnippetForm from "./components/SnippetForm";
import SnippetList from "./components/SnippetList";

function App() {
  const [snippets, setSnippets] = useState([]);
  const [search, setSearch] = useState("");

  /* --- LOAD FROM LOCALSTORAGE --- */
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("snippets") || "[]");
      setSnippets(saved);
    } catch (err) {
      setSnippets([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("snippets", JSON.stringify(snippets));
  }, [snippets]);

  const exportSnippets = () => {
    if (!snippets.length) return;

    const dataStr = JSON.stringify(snippets, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = "snippets.json";
    a.click();

    URL.revokeObjectURL(url);
  };

  const importSnippets = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);

        if (Array.isArray(data)) {
          setSnippets(data);
          alert("Snippets imported successfully!");
        } else {
          alert("Invalid file format");
        }
      } catch (err) {
        alert("Error reading file");
      }
    };

    reader.readAsText(file);
  };

  return (
    <div>
      <Navbar />

      <div className="main-vertical">

        <div className="top-bar">

          <input
            className="search"
            type="text"
            placeholder="🔍 Search snippets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button className="export-btn" onClick={exportSnippets}>
            Export
          </button>

          <input
            type="file"
            accept=".json"
            id="importFile"
            style={{ display: "none" }}
            onChange={importSnippets}
          />

          <label htmlFor="importFile" className="import-btn">
            Import
          </label>

        </div>

        <div className="form-box">
          <SnippetForm setSnippets={setSnippets} />
        </div>
        
        <SnippetList
          snippets={snippets}
          setSnippets={setSnippets}
          search={search}
        />

      </div>
    </div>
  );
}

export default App;