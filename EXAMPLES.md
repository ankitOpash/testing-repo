# Project examples — kahan kya milega

Yeh file sirf **reference** hai: routes, files, aur interview-style topics ka map.

---

## Routes (browser URL)

| Route | Kya seekhoge |
|--------|----------------|
| `/` | Simple counter (`App.jsx`) — local `useState` |
| `/apifetch` | **Baseline:** users list — `fetch` + `useEffect` + `useState` (Redux / TanStack **nahi**) |
| `/apifetch/tanstack` | Same UI, data **TanStack Query** `useQuery` + axios |
| `/apifetch/redux` | Same UI, **Redux** `createAsyncThunk` + slice |
| `/http-methods` | GET / POST / PUT / PATCH / DELETE — har ek button, **axios** (`httpMethodsExamples.js`) |
| `/crud-three-ways` | **POST, PUT, DELETE** teen tareeke: simple `fetch` vs Redux thunk vs `useMutation` |

---

## Main files (code kahan hai)

| Topic | File(s) |
|--------|---------|
| App entry, providers (Redux + TanStack Query + Router) | `src/main.jsx` |
| QueryClient defaults | `src/queryClient.js` |
| Axios client + users GET | `src/api/usersApi.js` |
| Saare HTTP verbs — functions | `src/api/httpMethodsExamples.js` |
| Simple fetch — POST / PUT / DELETE | `src/api/postsMutationsFetch.js` |
| Redux: counter | `src/store/counterSlice.js` |
| Redux: users list + thunk | `src/store/usersListSlice.js` |
| Redux: POST/PUT/DELETE demo | `src/store/postsCrudSlice.js` |
| Redux store combine | `src/store/store.js` |
| HTTP verbs demo UI | `src/HttpMethodsDemo.jsx` |
| CRUD 3-way demo UI | `src/CrudThreeWaysDemo.jsx` |

---

## Quick cheat sheet

1. **Sirf React (simple):** `ApiFetch.jsx`, `postsMutationsFetch.js`, `App.jsx`
2. **Redux:** `store/*Slice.js`, `ApiFetchRedux.jsx`, `CrudThreeWaysDemo.jsx` (section 2)
3. **TanStack Query:** `ApiFetchTanStackQuery.jsx`, `CrudThreeWaysDemo.jsx` (section 3), `queryClient.js`
4. **Axios syntax:** `usersApi.js`, `httpMethodsExamples.js`

---
curl https://api.openai.com/v1/responses \
  -H "Authorization: Bearer sk-xxxxxx" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gpt-4.1-mini",
    "input": "Hello"
  }'


async function callOpenAI() {
  try {
    const res = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        input: "let arr = [{name: 'Ankit', marks: 80}, {name: 'Rahul', marks: 60}, {name: 'Ankit', marks: 70}];// Output:{Ankit:150,Rahul:60} give js logic using reduce only code no markdown"
      })
    });

    const data = await res.json();

    const text = data.output[0].content[0].text;

    console.log(text);
  } catch (err) {
    console.error(err);
  }
}

callOpenAI();
## External doc

- TanStack Query install / concepts: [React Query — Installation](https://tanstack.com/query/latest/docs/framework/react/installation)
