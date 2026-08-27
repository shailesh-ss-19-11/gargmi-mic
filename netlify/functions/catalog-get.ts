import { getCatalogStore } from "./_lib/blobs";
import { stones, categories } from "../../lib/stones-data";
import { json } from "./_lib/http";

const handler = async () => {
  const store = getCatalogStore();
  const saved = await store.get("stones", { type: "json" });
  if (saved) return json(saved);

  // First read ever: seed the blob store from the build-time catalog so it
  // becomes the live source of truth from here on.
  const seed = { stones, categories };
  await store.setJSON("stones", seed);
  return json(seed);
};

export default handler;
