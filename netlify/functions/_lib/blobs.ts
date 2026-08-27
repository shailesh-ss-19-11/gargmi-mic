import { getStore } from "@netlify/blobs";

export function getContentStore() {
  return getStore({ name: "content", consistency: "strong" });
}

export function getCatalogStore() {
  return getStore({ name: "catalog", consistency: "strong" });
}

export function getImagesStore() {
  return getStore({ name: "images", consistency: "strong" });
}
