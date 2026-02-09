const BASE_URL = "https://jsonplaceholder.typicode.com/posts";

export async function getRequests() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error(`GET error: ${res.status}`);
  return res.json();
}

export async function createRequest(payload) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`POST error: ${res.status}`);
  return res.json();
}
