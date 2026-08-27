import { checkPassword, issueToken } from "./_lib/auth";
import { json, jsonError } from "./_lib/http";

const handler = async (req: Request) => {
  if (req.method === "OPTIONS") return json({});
  if (req.method !== "POST") return jsonError("Method not allowed", 405);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return jsonError("Invalid JSON body", 400);
  }
  if (!body || typeof body !== "object") {
    return jsonError("Invalid JSON body", 400);
  }

  const { password } = body as { password?: string };
  if (!password || !checkPassword(password)) {
    return jsonError("Invalid password", 401);
  }

  try {
    return json({ token: issueToken() });
  } catch {
    return jsonError("Server error while issuing session token", 500);
  }
};

export default handler;
