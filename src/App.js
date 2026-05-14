import React, {useState, useMemo } from "react";
import posts from "./posts";

function highlight(text, query){
  if(!query.trim())return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escaped})`,"gi");
  const parts = text.split(regex);
  return parts.map((part, i) => regex.test(part) ? <mark key={i}>{part}</mark> : part
);
}

export default function App(){
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return posts;
    const q = query.toLowerCase();
    return posts.filter(
      (p) => 
        p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q)
    );
  }, [query]);
  return(
    <div>
      <input type="text" placeholder="Search Posts" value={query} onChange={(e) => setQuery(e.target.value)}/>
      <p>{filtered.length} posts were found</p>
      {filtered.map((post) => (
      <div key={post.id}>
        <h2>{highlight(post.title, query)}</h2>
        <p><small>{post.date}</small></p>
        <p>{highlight(post.excerpt,query)}</p>
        <hr  />
      </div>
      ))}
    </div>
  );
}