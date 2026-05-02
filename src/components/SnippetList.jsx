import SnippetCard from "./SnippetCard";

function SnippetList({ snippets, setSnippets, search }) {
  const filtered = snippets.filter((s) =>
    s.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="grid">
      {filtered.map((snippet) => (
        <SnippetCard
          key={snippet.id}
          snippet={snippet}
          setSnippets={setSnippets}
        />
      ))}
    </div>
  );
}

export default SnippetList;