import { useState } from "react";
import { Link } from "react-router-dom";
import {
  createPostExample,
  deletePostExample,
  getPostByIdExample,
  getPostsByUserIdExample,
  getPostsExample,
  patchPostExample,
  replacePostExample,
} from "./api/httpMethodsExamples";

/**
 * Har button ek alag HTTP verb call karta hai — neeche JSON response dikhega.
 * Asli syntax src/api/httpMethodsExamples.js mein dekho (Hinglish comments).
 */
function HttpMethodsDemo() {
  const [log, setLog] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  async function run(label, fn) {
    setLoading(true);
    setErr(null);
    setLog({ label, stage: "calling…" });
    try {
      const data = await fn();
      setLog({ label, data });
    } catch (e) {
      setErr(e?.message ?? String(e));
      setLog({ label, error: true });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: "1rem", maxWidth: "42rem" }}>
      <h1>HTTP methods — Axios examples</h1>
      <p>
        <Link to="/">Home</Link>
        {" · "}
        <Link to="/apifetch">User list baseline</Link>
        {" · "}
        <Link to="/crud-three-ways">POST/PUT/DELETE — simple vs Redux vs TanStack</Link>
      </p>

      <p>Route: <code>/http-methods</code></p>

      <section style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
        <button
          type="button"
          disabled={loading}
          onClick={() => run("GET /posts (list)", getPostsExample)}
        >
          GET list
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={() => run("GET /posts/1", () => getPostByIdExample(1))}
        >
          GET one (id=1)
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={() =>
            run("GET /posts?userId=1", () => getPostsByUserIdExample(1))
          }
        >
          GET + query params
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={() => run("POST /posts", createPostExample)}
        >
          POST create
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={() => run("PUT /posts/1", () => replacePostExample(1))}
        >
          PUT replace
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={() => run("PATCH /posts/1", () => patchPostExample(1))}
        >
          PATCH partial
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={() => run("DELETE /posts/1", () => deletePostExample(1))}
        >
          DELETE
        </button>
      </section>

      {loading && <p>Loading…</p>}
      {err && <p style={{ color: "crimson" }}>Error: {err}</p>}

      {log && !loading && (
        <pre
          style={{
            marginTop: "1rem",
            padding: "0.75rem",
            background: "#f4f4f4",
            overflow: "auto",
            fontSize: "13px",
          }}
        >
          {JSON.stringify(log, null, 2)}
        </pre>
      )}
    </div>
  );
}

export default HttpMethodsDemo;
