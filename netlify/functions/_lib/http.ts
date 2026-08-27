export function json(data: unknown, init: ResponseInit = {}) {
  return new Response(JSON.stringify(data), {
    status: 200,
    ...init,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      ...(init.headers || {}),
    },
  });
}

export function jsonError(message: string, status = 400) {
  return json({ error: message }, { status });
}
