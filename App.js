
import React, { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient("SUPABASE_URL", "SUPABASE_KEY");

const quotes = [
  "You are stronger than you think.",
  "Your only limit is your mind.",
  "Progress, not perfection.",
  "Small steps every day lead to big results.",
];

function App() {
  const [user, setUser] = useState(null);
  const [entries, setEntries] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      if (user) fetchEntries(user.id);
    });
  }, []);

  const fetchEntries = async (userId) => {
    const { data } = await supabase.from("journal_entries").select("*").eq("user_id", userId);
    setEntries(data || []);
  };

  const saveEntry = async () => {
    await supabase.from("journal_entries").insert([{ title, content, user_id: user.id }]);
    setTitle(""); setContent(""); fetchEntries(user.id);
  };

  const quote = quotes[new Date().getDate() % quotes.length];

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif", background: "#E6E0F8" }}>
      {!user ? (
        <button onClick={() => supabase.auth.signInWithOAuth({ provider: "google" })}>
          Log in with Google
        </button>
      ) : (
        <>
          <h1>Glow-Up Journal</h1>
          <p><i>{quote}</i></p>
          <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} /><br/>
          <textarea placeholder="Write your thoughts..." value={content} onChange={e => setContent(e.target.value)} /><br/>
          <button onClick={saveEntry}>Save Entry</button>
          <div>
            {entries.map(e => (
              <div key={e.id}><strong>{e.title}</strong><p>{e.content}</p></div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default App;
