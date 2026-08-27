import { getCatalogStore } from "./_lib/blobs";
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
  const { stones, categories } = (body && typeof body === "object" ? body : {}) as { stones?: unknown; categories?: unknown };
  if (!Array.isArray(stones) || !Array.isArray(categories)) {
    return jsonError("Body must be { stones: [], categories: [] }", 400);
  }

  await getCatalogStore().setJSON("stones", { stones, categories });
  return json({ ok: true });
};

export default handler;
