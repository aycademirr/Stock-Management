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

export {
  encodeAssetImageSrc
};
//# sourceMappingURL=chunk-MASG2PLX.js.map
