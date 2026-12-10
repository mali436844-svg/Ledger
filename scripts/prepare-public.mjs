import fs from "node:fs";
import path from "node:path";

const publicDir = path.resolve(process.cwd(), "public");
const adsPath = path.join(publicDir, "ads.txt");

const rawClientId = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "").trim();
const match = rawClientId.match(/(?:ca-)?(pub-\d{10,20})/);

if (match) {
  const pubId = match[1];
  const content = `google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`;
  fs.writeFileSync(adsPath, content, "utf8");
  console.log(`[prepare-public] Wrote public/ads.txt for ${pubId}`);
} else {
  const template =
    "# Set NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX in your environment\n" +
    "# to automatically generate your live ads.txt entry during build.\n" +
    "# google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0\n";
  fs.writeFileSync(adsPath, template, "utf8");
  console.log("[prepare-public] No AdSense Publisher ID set; kept template ads.txt");
}
