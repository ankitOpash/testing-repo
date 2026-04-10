import { jsonPlaceholderClient } from "./usersApi";

/**
 * ========== AXIOS|_sk-proj-0sQS-|     — HTTP methods cheat sheet (interview) ==========
 *
 * GET    — data READ    → axios.get(url, { params: { key: 'val' } })  // query string ?key=val
 * POST   — CREATE       → axios.post(url, bodyObject)                  // body JSON
 * PUT    — full UPDATE  → axios.put(url, fullResourceObject)            // poora resource bhejo
 * PATCH  — partial      → axios.patch(url, { onlyChangedFields })      // sirf jo change ho
 * DELETE — REMOVE      → axios.delete(url)                             // kabhi body bhi: { data: {} }
 *_a6bWaFt19nWN5dlZUm_Rkm-KT2JunOeA5T-nQbGbnNWG4oKJu9VhruX-9IqPcTlv0RD7T3BlbkFJ3flV4iymFtsGBYJCqsVNnyK76zdnQnvnkElClAyRZLjHtTGbT_s0oBpxu9YExszs1y8g3t7_kA
 * Response: hamesha res.data (parsed JSON), status → res.status
 * JSONPlaceholder fake API — POST/PUT/DELETE asli server pe save nahi hota, par response same shape milta hai.
 */

const POSTS = "/posts";

/** GET — saari posts (list) */
export async function getPostsExample() {
  const res = await jsonPlaceholderClient.get(POSTS);
  return res.data;
}

/** GET — ek post id se (detail) — id URL mein */
export async function getPostByIdExample(id = 1) {
  const res = await jsonPlaceholderClient.get(`${POSTS}/${id}`);
  return res.data;
}

/** GET — query params ke sath (search/filter style) — ?userId=1 */
export async function getPostsByUserIdExample(userId = 1) {
  const res = await jsonPlaceholderClient.get(POSTS, {
    params: { userId },
  });
  return res.data;
}

/** POST — naya resource create — body object do */
export async function createPostExample() {
  const body = {
    title: "Interview demo post",
    body: "Axios POST example",
    userId: 1,
  };
  const res = await jsonPlaceholderClient.post(POSTS, body);
  return res.data; // API wapas object + fake id (e.g. 101) deti hai
}

/** PUT — poori post replace (id same, baaki fields tumhare) */
export async function replacePostExample(id = 1) {
  const body = {
    id,
    title: "PUT — full replace",
    body: "poora object bhejna padta hai PUT mein",
    userId: 1,
  };
  const res = await jsonPlaceholderClient.put(`${POSTS}/${id}`, body);
  return res.data;
}

/** PATCH — sirf jo field change karni ho */
export async function patchPostExample(id = 1) {
  const res = await jsonPlaceholderClient.patch(`${POSTS}/${id}`, {
    title: "PATCH — sirf title change",
  });
  return res.data;
}

/** DELETE — resource hatao — id URL mein */
export async function deletePostExample(id = 1) {
  const res = await jsonPlaceholderClient.delete(`${POSTS}/${id}`);
  return res.data; // JSONPlaceholder: mostly empty object {}
}
