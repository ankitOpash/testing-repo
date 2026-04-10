/**
 * SIMPLE way — sirf browser fetch (Redux / TanStack ke bina).
 * POST / PUT / DELETE = method + headers + body (PUT/POST ke liye JSON.stringify)
 */
const BASE = "https://jsonplaceholder.typicode.com";

export async function simplePostPost() {
  const res = await fetch(`${BASE}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: "Simple fetch — POST",
      body: "create new resource",
      userId: 1,
    }),
  });
  if (!res.ok) throw new Error(`POST failed: ${res.status}`);
  return res.json();
}

export async function simplePutPost() {
  const res = await fetch(`${BASE}/posts/1`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: 1,
      title: "Simple fetch — PUT",
      body: "poora resource replace",
      userId: 1,
    }),
  });
  if (!res.ok) throw new Error(`PUT failed: ${res.status}`);
  return res.json();
}

export async function simpleDeletePost() {
  const res = await fetch(`${BASE}/posts/1`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error(`DELETE failed: ${res.status}`);
  return res.json();
}
