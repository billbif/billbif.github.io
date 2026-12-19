const endpoints = new Map([
  ["https://billbif.github.io", "https://billbif-loq-15irx10.taile4f943.ts.net/api/chat"],
  ["http://127.0.0.1:8081", "http://127.0.0.1:8001/api/chat"]
]);
const endpoint = endpoints.get(window.location.origin);

async function requestAnswer({ question, language }) {
  const response = await fetch(endpoint, {
    method: "POST",
    mode: "cors",
    credentials: "omit",
    redirect: "error",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, language }),
    signal: AbortSignal.timeout(55000)
  });
  if (!response.ok) throw new Error(`Assistant API returned ${response.status}`);
  const { answer } = await response.json();
  if (typeof answer !== "string" || !answer.trim()) throw new Error("Empty assistant response");
  return answer;
}

export const askAssistant = endpoint ? requestAnswer : null;
