import { getImagesStore } from "./_lib/blobs";
import { verifyToken } from "./_lib/auth";
import { json, jsonError } from "./_lib/http";

const MAX_BYTES = 4 * 1024 * 1024; // 4MB — keep under Netlify's sync function payload limit

// Raster formats only — deliberately excludes image/svg+xml, which browsers render as an
// executable document and would let an uploaded file run script in this site's origin.
const ALLOWED_CONTENT_TYPES = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/avif"]);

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

  const { key, dataBase64, contentType } = (body && typeof body === "object" ? body : {}) as {
    key?: string;
    dataBase64?: string;
    contentType?: string;
  };
  if (!key || !dataBase64 || !contentType) {
    return jsonError("Missing key, dataBase64 or contentType", 400);
  }
  if (!ALLOWED_CONTENT_TYPES.has(contentType)) {
    return jsonError("Only PNG, JPEG, WEBP, GIF or AVIF uploads are allowed", 400);
  }

  const buffer = Buffer.from(dataBase64, "base64");
  if (buffer.byteLength > MAX_BYTES) {
    return jsonError("Image too large (max 4MB)", 413);
  }
  const arrayBuffer = buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength) as ArrayBuffer;

  await getImagesStore().set(key, arrayBuffer, { metadata: { contentType } });
  return json({ ok: true, key });
};

export default handler;
