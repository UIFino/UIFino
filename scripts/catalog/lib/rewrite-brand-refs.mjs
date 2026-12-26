import fs from "node:fs";
import path from "node:path";

/**
 * Rewrites `/catalog/<brandId>/...` asset references inside
 * `src/registry/catalog/websites/<brandId>/{index,scraped}.ts`
 * according to a Map<oldPublicPath, newPublicPath>.
 *
 * Returns the number of TS files modified.
 */
export function rewriteBrandAssetPaths(repoRoot, brandId, pathRenames) {
  if (!pathRenames || pathRenames.size === 0) return 0;

  const brandDir = path.join(repoRoot, "src", "registry", "catalog", "websites", brandId);
  let touched = 0;

  for (const fileName of ["index.ts", "scraped.ts"]) {
    const fullPath = path.join(brandDir, fileName);
    if (!fs.existsSync(fullPath)) continue;

    const before = fs.readFileSync(fullPath, "utf8");
    let after = before;
    for (const [oldPath, newPath] of pathRenames.entries()) {
      if (oldPath === newPath) continue;
      if (after.includes(oldPath)) {
        after = after.split(oldPath).join(newPath);
      }
    }

    if (after !== before) {
      fs.writeFileSync(fullPath, after, "utf8");
      touched += 1;
    }
  }

  return touched;
}
