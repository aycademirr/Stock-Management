// src/app/core/utils/asset-image-url.ts
function encodeAssetImageSrc(path) {
  const trimmed = path.trim();
  const prefix = "assets/products/";
  if (!trimmed.startsWith(prefix)) {
    return trimmed;
  }
  const file = trimmed.slice(prefix.length);
  if (!file)
    return trimmed;
  return prefix + encodeURIComponent(file);
}
function resolveProductImageSrc(storedPath, apiOrigin) {
  const u = storedPath.trim();
  if (!u)
    return "";
  if (/^https?:\/\//i.test(u))
    return u;
  const pathOrAsset = encodeAssetImageSrc(u);
  if (pathOrAsset.startsWith("/uploads/")) {
    const base = apiOrigin.replace(/\/$/, "");
    return base ? `${base}${pathOrAsset}` : pathOrAsset;
  }
  return pathOrAsset;
}

export {
  resolveProductImageSrc
};
//# sourceMappingURL=chunk-UERD4A2W.js.map
