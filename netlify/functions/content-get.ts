import { getContentStore } from "./_lib/blobs";
import { DEFAULT_CONTENT } from "../../lib/default-content";
import { json } from "./_lib/http";

const handler = async () => {
  const saved = await getContentStore().get("site", { type: "json" });
  return json(saved ?? DEFAULT_CONTENT);
};

export default handler;
