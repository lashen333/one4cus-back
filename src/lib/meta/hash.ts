// src\lib\meta\hash.ts
//hash the personal data before the sending
import { createHash } from "crypto";

export function sha256(value: string) {
  return createHash("sha256")
    .update(value.trim().toLowerCase())
    .digest("hex");
}