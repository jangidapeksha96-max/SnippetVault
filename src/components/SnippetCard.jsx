import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

function SnippetCard({ snippet, setSnippets }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newCode, setNewCode] = useState(snippet.code);

  const getColor = (lang) => {
    switch (lang) {
      case "JavaScript":
        return "#facc15";
      case "Python":
        return "#4ade80";
      case "C++":
        return "#60a5fa";
      default:
        return "#e5e7eb";
    }
  };

  const getLang = (lang) => {
    if (lang === "C++") return "cpp";
    return lang.toLowerCase();
  };

  const handleDelete = () => {
    setSnippets((prev) =>
      prev.filter((item) => item.id !== snippet.id)
    );
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(snippet.code);
    window.dispatchEvent(new Event("show-toast")); // trigger toast
  };

  const handleSave = () => {
    setSnippets((prev) =>
      prev.map((item) =>
        item.id === snippet.id
          ? { ...item, code: newCode }
          : item
      )
    );
    setIsEditing(false);
  };

  return (
    <div className="card">
      <h3>{snippet.title}</h3>

      <span
        className="tag"
        style={{ background: getColor(snippet.language) }}
      >
        {snippet.language}
      </span>

      {isEditing ? (
        <textarea
          value={newCode}
          onChange={(e) => setNewCode(e.target.value)}
          rows="5"
        />
      ) : (
        <SyntaxHighlighter
          language={getLang(snippet.language)}
          style={vscDarkPlus}
          customStyle={{
            borderRadius: "10px",
            fontSize: "13px",
          }}
        >
          {snippet.code}
        </SyntaxHighlighter>
      )}

      <div className="card-actions">
        {isEditing ? (
          <button onClick={handleSave}>Save</button>
        ) : (
          <button onClick={handleCopy}>Copy</button>
        )}

        <button onClick={() => setIsEditing(!isEditing)}>
          {isEditing ? "Cancel" : "Edit"}
        </button>

        <button onClick={handleDelete}>Delete</button>
      </div>
    </div>
  );
}

export default SnippetCard;