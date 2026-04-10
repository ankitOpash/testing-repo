import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { loadUsersFromApi, setUsersSearch } from "./store/usersListSlice";

/**
 * Pure Redux flow: list + loading + error + search sab store mein (usersList slice).
 * API axios se createAsyncThunk ke through — ApiFetch.jsx wala simple useEffect yahan nahi.
 */
function ApiFetchRedux() {
  const dispatch = useDispatch();
  const { items: users, status, error, search } = useSelector(
    (state) => state.usersList,
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(loadUsersFromApi());
    }
  }, [dispatch, status]);

  const loading = status === "loading";
  const failed = status === "failed";

  const q = search.trim().toLowerCase();
  const filtered = q
    ? users.filter((u) =>
        `${u.name} ${u.email} ${u.username}`.toLowerCase().includes(q),
      )
    : users;

  return (
    <div>
      <h1>User List — Redux (async thunk)</h1>
      <p>
        <Link to="/">Home</Link>
        {" · "}
        <Link to="/apifetch">Baseline (fetch + useState)</Link>
        {" · "}
        <Link to="/apifetch/tanstack">TanStack Query</Link>
      </p>

      <p>
        <button
          type="button"
          onClick={() => dispatch(loadUsersFromApi())}
          disabled={loading}
        >
          Reload from API
        </button>
      </p>

      <input
        type="text"
        placeholder="Search by name, email, or username"
        value={search}
        onChange={(e) => dispatch(setUsersSearch(e.target.value))}
        disabled={loading || failed}
      />

      {loading && <p>Loading… (Redux pending)</p>}

      {failed && <p>Error: {error}</p>}

      {!loading && !failed && (
        <ul>
          {filtered.map((user) => (
            <li key={user.id}>
              <strong>{user.name}</strong> — {user.email} (@{user.username})
            </li>
          ))}
        </ul>
      )}

      {!loading && !failed && filtered.length === 0 && (
        <p>No users match your search.</p>
      )}
    </div>
  );
}

export default ApiFetchRedux;
