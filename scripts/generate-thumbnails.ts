import { readdir, stat } from 'node:fs/promises';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const SCULPTURES_DIR = join(process.cwd(), 'public', 'content', 'images', 'sculptures');
const MAX_WIDTH = 600;

async function generateThumbnails() {
  console.log(`Scanning for images in ${SCULPTURES_DIR}...`);

  try {
    const files = await readdir(SCULPTURES_DIR);
    let processedCount = 0;
    let skippedCount = 0;

    for (const file of files) {
      if (!file.match(/\.(jpg|jpeg|png|webp)$/i)) {
        continue;
      }

      // Skip already-generated thumbnails
      if (file.includes('-thumb.')) {
        continue;
      }

      const parsedPath = parse(file);
      const thumbFilename = `${parsedPath.name}-thumb.webp`;
      const thumbPath = join(SCULPTURES_DIR, thumbFilename);
      const originalPath = join(SCULPTURES_DIR, file);

      // Check if thumbnail already exists
      try {
        await stat(thumbPath);
        // Thumbnail exists, skip
        skippedCount++;
        continue;
      } catch (e) {
        // file doesn't exist, proceed to generate
      }

      console.log(`Generating thumbnail for ${file}...`);
      await sharp(originalPath)
        .resize({ width: MAX_WIDTH, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(thumbPath);
      
      processedCount++;
    }

    console.log(`\nDone! Generated ${processedCount} new thumbnails. Skipped ${skippedCount} existing.}`);
  } catch (error) {
    console.error('Error generating thumbnails:', error);
    process.exit(1);
  }
}

generateThumbnails();
