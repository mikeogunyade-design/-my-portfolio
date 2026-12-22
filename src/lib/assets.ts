import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";
import { localAsset } from "@/data/personal";
export function publicAssetExists(value: string | null) {
  return (
    localAsset(value) && existsSync(path.join(process.cwd(), "public", value!))
  );
}
