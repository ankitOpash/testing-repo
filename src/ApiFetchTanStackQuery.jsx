import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "react-router-dom";
import { fetchUsersWithAxios } from "./api/usersApi";

const USERS_QUERY_KEY = ["users", "tanstack-demo"];

/**
 * Ye file sirf TanStack Query dikhane ke liye — ApiFetch.jsx jaisa UI, par data useQuery se.
 * - queryKey: cache ki identity
 * - queryFn: axios wala function (api/usersApi.js)
 */
function ApiFetchTanStackQuery() {
  const [search, setSearch] = useState("");

  const { data: users = [], isPending, isError, error, refetch } = useQuery({
    queryKey: USERS_QUERY_KEY,
    queryFn: fetchUsersWithAxios,
  });

  const q = search.trim().toLowerCase();
  const filtered = q
    ? users.filter((u) =>
        `${u.name} ${u.email} ${u.username}`.toLowerCase().includes(q),
      )
    : users;

  return (
    <div>
      <h1>User List — TanStack Query</h1>
      <p>
        <Link to="/">Home</Link>
        {" · "}
        <Link to="/apifetch">Baseline (fetch + useState)</Link>
        {" · "}
        <Link to="/apifetch/redux">Redux + thunk</Link>
      </p>

      <p>
        <button type="button" onClick={() => refetch()}>
          Refetch
        </button>
      </p>

      <input
        type="text"
        placeholder="Search by name, email, or username"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        disabled={isPending || isError}
      />

      {isPending && <p>Loading… (useQuery)</p>}

      {isError && (
        <p>
          Error: {error?.message}{" "}
          <button type="button" onClick={() => refetch()}>
            Retry
          </button>
        </p>
      )}

      {!isPending && !isError && (
        <ul>
          {filtered.map((user) => (
            <li key={user.id}>
              <strong>{user.name}</strong> — {user.email} (@{user.username})
            </li>
          ))}
        </ul>
      )}

      {!isPending && !isError && filtered.length === 0 && (
        <p>No users match your search.</p>
      )}
    </div>
  );
}

export default ApiFetchTanStackQuery;
