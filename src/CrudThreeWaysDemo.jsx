import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  createPostExample,
  deletePostExample,
  replacePostExample,
} from "./api/httpMethodsExamples";
import {
  simpleDeletePost,
  simplePostPost,
  simplePutPost,
} from "./api/postsMutationsFetch";
import {
  clearPostsCrudDemo,
  reduxDeletePost,
  reduxPostCreate,
  reduxPutReplace,
} from "./store/postsCrudSlice";

/**
 * Ek hi kaam — POST / PUT / DELETE — teen styles:
 * 1) Simple: fetch + useState (local), code: api/postsMutationsFetch.js
 * 2) Redux: dispatch(createAsyncThunk), code: store/postsCrudSlice.js
 * 3) TanStack: useMutation, axios: api/httpMethodsExamples.js
 */
function CrudThreeWaysDemo() {
  return (
    <div style={{ padding: "1rem", maxWidth: "52rem" }}>
      <h1>POST · PUT · DELETE — 3 tareeke</h1>
      <p>
        <Link to="/">Home</Link>
        {" · "}
        <Link to="/apifetch">Simple GET (users)</Link>
        {" · "}
        <Link to="/http-methods">Saare HTTP verbs (Axios buttons)</Link>
      </p>
      <p>Route: <code>/crud-three-ways</code></p>

      <hr />

      <SimpleFetchSection />
      <hr />
      <ReduxSection />
      <hr />
      <TanStackSection />
    </div>
  );
}

function SimpleFetchSection() {
  const [last, setLast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  async function run(fn, label) {
    setLoading(true);
    setErr(null);
    try {
      const data = await fn();
      setLast({ way: "Simple fetch", label, data });
    } catch (e) {
      setErr(e?.message ?? String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <h2>1) Simple — fetch + useState</h2>
      <p>
        <code>fetch(url, {"{"} method: &apos;POST&apos; | &apos;PUT&apos; |
        &apos;DELETE&apos;, headers, body {"}"})</code> phir{" "}
        <code>res.json()</code>
      </p>
      <button
        type="button"
        disabled={loading}
        onClick={() => run(simplePostPost, "POST")}
      >
        POST
      </button>{" "}
      <button
        type="button"
        disabled={loading}
        onClick={() => run(simplePutPost, "PUT")}
      >
        PUT
      </button>{" "}
      <button
        type="button"
        disabled={loading}
        onClick={() => run(simpleDeletePost, "DELETE")}
      >
        DELETE
      </button>
      {loading && <p>Loading…</p>}
      {err && <p style={{ color: "crimson" }}>{err}</p>}
      {last && !loading && (
        <pre style={{ fontSize: 12, overflow: "auto" }}>
          {JSON.stringify(last, null, 2)}
        </pre>
      )}
    </section>
  );
}

function ReduxSection() {
  const dispatch = useDispatch();
  const { last, status, error } = useSelector((s) => s.postsCrud);
  const busy = status === "loading";

  return (
    <section>
      <h2>2) Redux — dispatch(thunk)</h2>
      <p>
        <code>dispatch(reduxPostCreate())</code> → thunk andar axios call
        karti hai → <code>extraReducers</code> se <code>state.postsCrud.last</code>{" "}
        update
      </p>
      <button
        type="button"
        disabled={busy}
        onClick={() => dispatch(reduxPostCreate())}
      >
        POST
      </button>{" "}
      <button
        type="button"
        disabled={busy}
        onClick={() => dispatch(reduxPutReplace())}
      >
        PUT
      </button>{" "}
      <button
        type="button"
        disabled={busy}
        onClick={() => dispatch(reduxDeletePost())}
      >
        DELETE
      </button>{" "}
      <button type="button" onClick={() => dispatch(clearPostsCrudDemo())}>
        Clear
      </button>
      {busy && <p>Loading…</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {last && !busy && (
        <pre style={{ fontSize: 12, overflow: "auto" }}>
          {JSON.stringify({ way: "Redux thunk", ...last }, null, 2)}
        </pre>
      )}
    </section>
  );
}

function TanStackSection() {
  // ek hi useMutation — variable verb; warna teen hooks ka purana .data mix ho jata hai
  const m = useMutation({
    mutationFn: async (verb) => {
      if (verb === "POST") return createPostExample();
      if (verb === "PUT") return replacePostExample(1);
      return deletePostExample(1);
    },
  });

  const last =
    m.isSuccess && m.data !== undefined
      ? { method: m.variables, data: m.data }
      : null;

  return (
    <section>
      <h2>3) TanStack Query — useMutation</h2>
      <p>
        <code>useMutation({"{"} mutationFn: (verb) =&gt; ... {"}"})</code> →{" "}
        <code>mutate(&apos;POST&apos;)</code> / <code>&apos;PUT&apos;</code> /{" "}
        <code>&apos;DELETE&apos;</code> — <code>isPending</code>,{" "}
        <code>data</code>, <code>error</code>
      </p>
      <button
        type="button"
        disabled={m.isPending}
        onClick={() => m.mutate("POST")}
      >
        POST
      </button>{" "}
      <button
        type="button"
        disabled={m.isPending}
        onClick={() => m.mutate("PUT")}
      >
        PUT
      </button>{" "}
      <button
        type="button"
        disabled={m.isPending}
        onClick={() => m.mutate("DELETE")}
      >
        DELETE
      </button>
      {m.isPending && <p>Loading…</p>}
      {m.isError && (
        <p style={{ color: "crimson" }}>
          {m.error?.message ?? String(m.error)}
        </p>
      )}
      {last && !m.isPending && (
        <pre style={{ fontSize: 12, overflow: "auto" }}>
          {JSON.stringify({ way: "useMutation", ...last }, null, 2)}
        </pre>
      )}
    </section>
  );
}

export default CrudThreeWaysDemo;
