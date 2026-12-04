const OWNER = "nathantendosaas-star";
const REPOSITORY = "Naseeb";
const REF = "main";

function assetPath(path: string): string {
  const clean = path.replace(/^\/+/, "").replace(/^public\//, "");
  return clean.split("/").map((part) => encodeURIComponent(part)).join("/");
}

export function getGitHubAssetUrl(path?: string): string {
  if (!path) return "";
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  const encodedPath = assetPath(path);
  if (/\.(mp4|webm|mov)(?:$|\?)/i.test(path)) {
    return `https://media.githubusercontent.com/media/${OWNER}/${REPOSITORY}/${REF}/public/${encodedPath}`;
  }
  return `https://raw.githubusercontent.com/${OWNER}/${REPOSITORY}/${REF}/public/${encodedPath}`;
}
