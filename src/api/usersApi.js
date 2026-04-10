import axios from "axios";

/**
 * AXIOS vs FETCH (interview one-liners):
 * - fetch: browser built-in, har baar manually .json(), status check, interceptors nahi by default
 * - axios: promise-based, response.data auto-parse (JSON), interceptors, cancel token / AbortController, timeouts easy
 *
 * Neeche axios.create se ek "client" banaya — baseURL ek jagah, baaki endpoints short.
 */
export const jsonPlaceholderClient = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 15_000,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Users list laane ke liye GET — TanStack Query is function ko queryFn ke taur pe call karega.
 * axios.get ka result: res.data mein array milta hai (fetch jaisa .json() alag se nahi)
 */
export async function fetchUsersWithAxios() {
  const res = await jsonPlaceholderClient.get("/users");
  // 4xx/5xx pe axios khud throw karta hai — try/catch useQuery ke error state mein dikhega
  return res.data;
}
