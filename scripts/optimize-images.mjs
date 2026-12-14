
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const root = "public/images/projects";
const backupRoot = "image-backups";

async function optimize(directory) {
  const entries = await fs.readdir(directory, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    const file = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      await optimize(file);
      continue;
    }

    if (!entry.name.endsWith(".webp")) continue;

    const original = await fs.stat(file);

    // Leave already optimized images alone.
    if (original.size < 150 * 1024) continue;

    try {
      const metadata = await sharp(file).metadata();

      const isPortrait =
        metadata.height > metadata.width;

      const isLogo =
        entry.name.toLowerCase().includes("logo");

      const buffer = await sharp(file)
        .resize({
          width: isLogo ? 512 : isPortrait ? 1080 : 1600,
          height: isLogo ? 512 : isPortrait ? 2400 : 1200,
          fit: "inside",
          withoutEnlargement: true,
        })
        .webp({
          quality: isLogo ? 90 : 85,
          effort: 6,
        })
        .toBuffer();

      if (buffer.length >= original.size) continue;

      // Preserve the original image outside public/.
      const backup = path.join(
        backupRoot,
        path.relative(root, file)
      );

      await fs.mkdir(path.dirname(backup), {
        recursive: true,
      });

      try {
        await fs.copyFile(
          file,
          backup,
          1
        );
      } catch (error) {
        if (error.code !== "EEXIST") throw error;
      }

      await fs.writeFile(file, buffer);

      const before = (original.size / 1024).toFixed(1);
      const after = (buffer.length / 1024).toFixed(1);
      const savings = (
        (1 - buffer.length / original.size) * 100
      ).toFixed(1);

      console.log(
        `${file}: ${before} KB -> ${after} KB (${savings}% saved)`
      );
    } catch (error) {
      console.error(`Failed: ${file}`, error.message);
    }
  }
}

await optimize(root);

console.log("\nImage optimization complete.");
