import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API = "https://jsonplaceholder.typicode.com/users";

/**
 * BASELINE / EXPLAINER PAGE (interview ke liye reference):
 * - Koi Redux nahi, koi TanStack Query nahi
 * - Sirf React: useState + useEffect + browser fetch
 * - Same UI pattern baaki demo files mein copy hai taaki compare karo
 *
 * Next steps dekhne ke liye:
 * - /apifetch/tanstack → TanStack Query + axios (alag file)
 * - /apifetch/redux    → Redux Toolkit + createAsyncThunk (alag file + slice)
 * - /crud-three-ways   → POST/PUT/DELETE: simple fetch vs Redux vs useMutation
 */
function ApiFetch() {
  // users: API se aaya hua poora list local state mein
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // search: sirf is component ke andar — global store nahi
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadUsers() {
      try {
        const res = await fetch(API);
        if (!res.ok) throw new Error("Request failed");
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    }
    loadUsers();
  }, []);

  const q = search.trim().toLowerCase();
  const filtered = q
    ? users.filter((u) =>
        `${u.name} ${u.email} ${u.username}`.toLowerCase().includes(q),
      )
    : users;

  return (
    <div>
      <h1>User List App (baseline — fetch + useState)</h1>
      <p>
        <Link to="/">Back to home</Link>
        {" · "}
        <Link to="/apifetch/tanstack">TanStack Query version</Link>
        {" · "}
        <Link to="/apifetch/redux">Redux version</Link>
        {" · "}
        <Link to="/http-methods">GET / POST / PUT / PATCH / DELETE (Axios)</Link>
        {" · "}
        <Link to="/crud-three-ways">POST/PUT/DELETE — 3 tareeke</Link>
      </p>

      <input
        type="text"
        placeholder="Search by name, email, or username"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        disabled={loading || error}
      />

      {loading && <p>Loading…</p>}

      {error && <p>Error: {error}</p>}

      {!loading && !error && (
        <ul>
          {filtered.map((user) => (
            <li key={user.id}>
              <strong>{user.name}</strong> — {user.email} (@{user.username})
            </li>
          ))}
        </ul>
      )}

      {!loading && !error && filtered.length === 0 && (
        <p>No users match your search.</p>
      )}
    </div>
  );
}

export default ApiFetch;
