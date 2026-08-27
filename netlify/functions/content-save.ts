import { getContentStore } from "./_lib/blobs";
import { verifyToken } from "./_lib/auth";
import { json, jsonError } from "./_lib/http";

const handler = async (req: Request) => {
  if (req.method === "OPTIONS") return json({});
  if (req.method !== "POST") return jsonError("Method not allowed", 405);
  if (!verifyToken(req.headers.get("authorization"))) return jsonError("Unauthorized", 401);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return jsonError("Invalid JSON body", 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return jsonError("Content must be a JSON object", 400);
  }

  await getContentStore().setJSON("site", body);
  return json({ ok: true });
};

export default handler;
