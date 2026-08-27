import type { ListResultBlob } from "@netlify/blobs";
import { getImagesStore } from "./_lib/blobs";
import { json } from "./_lib/http";

// Lets the frontend know which image slots have an admin-uploaded override,
// without fetching (or guessing at) every image up front.
const handler = async () => {
  const { blobs } = await getImagesStore().list();
  return json({ keys: blobs.map((b: ListResultBlob) => b.key) });
};

export default handler;
