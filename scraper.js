/**
 * download-stones.js
 *
 * Downloads all stone images and saves them to the target folder.
 * Usage:
 *   node download-stones.js
 *
 * Requires Node.js (no extra npm packages needed).
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

// ── Config ──────────────────────────────────────────────
const SAVE_DIR = 'D:\\personal\\gargimic\\public\\assets\\stones-images\\';

// ── Image list ──────────────────────────────────────────
// Note: #20 was a duplicate of #9 (tiger's eye), so it's omitted here.
const images = [
  { filename: '_src_AMETHYST.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Quartz_var_Amethyst_Specimen_22.JPG/500px-Quartz_var_Amethyst_Specimen_22.JPG' },
  { filename: '_src_MALACHITE.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Botryoidal_malachite_02.jpg/500px-Botryoidal_malachite_02.jpg' },
  { filename: '_src_CHRYSOCOLLA.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/1/1c/Chrysocolla-Malachite-Azurite-240241.jpg' },
  { filename: '_src_PERIDOT.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Forsterite-256945.jpg/500px-Forsterite-256945.jpg' },
  { filename: '_src_LABRADORITE.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Labradorite_%28Wiborg_Batholith%2C_1633_Ma%3B_Kymi_Province%2C_Finland%29_7.jpg/500px-Labradorite_%28Wiborg_Batholith%2C_1633_Ma%3B_Kymi_Province%2C_Finland%29_7.jpg' },
  { filename: '_src_AZURITE.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Native_copper%2C_malachite%2C_and_azurite_%28GeoDIL_number_-_895%29.jpg/500px-Native_copper%2C_malachite%2C_and_azurite_%28GeoDIL_number_-_895%29.jpg' },
  { filename: '_src_CLEAR_QUARTZ.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/1/13/Quartz-252516.jpg' },
  { filename: '_src_SNOWFLAKE_OBS.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Snowflake_obsidian_%28GeoDIL_number_-_414%29.jpg/500px-Snowflake_obsidian_%28GeoDIL_number_-_414%29.jpg' },
  { filename: '_src_TIGER_EYE.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Egg-shaped_tiger%27s_eye_quartz_2.jpg/500px-Egg-shaped_tiger%27s_eye_quartz_2.jpg' },
  { filename: '_src_GRN_AVENTURINE.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Quartz%2C_aventurine_%28GeoDIL_number_-_2517%29.jpg/500px-Quartz%2C_aventurine_%28GeoDIL_number_-_2517%29.jpg' },
  { filename: '_src_KYANITE.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/f/f7/Kyanite-207243.jpg' },
  { filename: '_src_GRANITE.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Biotite-hornblende_granite_%28GeoDIL_number_-_21%29.jpg/500px-Biotite-hornblende_granite_%28GeoDIL_number_-_21%29.jpg' },
  { filename: '_src_LEPIDOLITE.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Lepidolite-lep2-01a.jpg/500px-Lepidolite-lep2-01a.jpg' },
  { filename: '_src_BLK_TOURM.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Schorl_-_Galil%C3%A9ia%2C_Minas_Gerais%2C_Brazil.jpg/500px-Schorl_-_Galil%C3%A9ia%2C_Minas_Gerais%2C_Brazil.jpg' },
  { filename: '_src_GEODE.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Opened_dark_purple_amethyst_cathedral_in_Crystal_Mountain_Museum.jpg/500px-Opened_dark_purple_amethyst_cathedral_in_Crystal_Mountain_Museum.jpg' },
  { filename: '_src_CAVANSITE.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Cavansite-pkn3a.jpg/500px-Cavansite-pkn3a.jpg' },
  { filename: '_src_SODALITE.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Sodalite-aegirine-albite_pegmatite%2C_Ice_River_Complex_BC.jpg/500px-Sodalite-aegirine-albite_pegmatite%2C_Ice_River_Complex_BC.jpg' },
  { filename: '_src_AMAZONITE.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Amazonite_%288213232829%29.jpg/500px-Amazonite_%288213232829%29.jpg' },
  { filename: '_src_SELENITE.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Gypsum_%28selenite%29_%28GeoDIL_number_-_609%29.jpg/500px-Gypsum_%28selenite%29_%28GeoDIL_number_-_609%29.jpg' },
];

// ── Helpers ─────────────────────────────────────────────

/**
 * Wikimedia thumbnail URLs look like:
 *   .../commons/thumb/8/83/Filename.JPG/500px-Filename.JPG
 * Every thumb request triggers on-demand resizing on Wikimedia's servers,
 * which is heavily rate-limited. The *original* file, served from:
 *   .../commons/8/83/Filename.JPG
 * is not resized on-the-fly and isn't subject to that same throttling.
 * This converts a thumb URL to its original-file equivalent when possible.
 */
function toOriginalUrl(url) {
  const thumbMarker = '/commons/thumb/';
  const idx = url.indexOf(thumbMarker);
  if (idx === -1) return url; // not a thumb URL, leave as-is

  const afterThumb = url.slice(idx + thumbMarker.length); // e.g. "8/83/File.JPG/500px-File.JPG"
  const parts = afterThumb.split('/');
  if (parts.length < 3) return url; // unexpected shape, leave as-is

  // Drop the last segment (the "500px-..." resized filename)
  parts.pop();
  const originalPath = parts.join('/'); // e.g. "8/83/File.JPG"

  return url.slice(0, idx) + '/commons/' + originalPath;
}

/**
 * Waits for the given number of milliseconds.
 */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Makes a single attempt to download a file, following redirects.
 * Rejects with an Error that has a `statusCode` property on HTTP failure,
 * so the retry wrapper can decide whether to back off and retry.
 */
function attemptDownload(url, destPath, redirectCount = 0) {
  return new Promise((resolve, reject) => {
    if (redirectCount > 5) {
      return reject(new Error(`Too many redirects for ${url}`));
    }

    const request = https.get(
      url,
      {
        headers: {
          // A descriptive User-Agent per Wikimedia's bot policy — reduces chance of being blocked.
          'User-Agent':
            'Mozilla/5.0 (compatible; stone-image-downloader/1.0; +local-script)',
          Accept: 'image/*,*/*;q=0.8',
        },
      },
      (response) => {
        // Handle redirects (Wikimedia thumbnails sometimes redirect)
        if (
          response.statusCode >= 300 &&
          response.statusCode < 400 &&
          response.headers.location
        ) {
          response.resume(); // discard this response body
          return attemptDownload(response.headers.location, destPath, redirectCount + 1)
            .then(resolve)
            .catch(reject);
        }

        if (response.statusCode !== 200) {
          response.resume();
          const err = new Error(
            `Request failed for ${url} — Status: ${response.statusCode}`
          );
          err.statusCode = response.statusCode;
          return reject(err);
        }

        const fileStream = fs.createWriteStream(destPath);
        response.pipe(fileStream);

        fileStream.on('finish', () => {
          fileStream.close(() => resolve());
        });

        fileStream.on('error', (err) => {
          fs.unlink(destPath, () => reject(err));
        });
      }
    );

    request.on('error', (err) => reject(err));
  });
}

/**
 * Downloads a file with retry + exponential backoff on 429 (rate limit)
 * and 5xx (server error) responses.
 */
async function downloadFile(url, destPath, maxRetries = 6) {
  let attempt = 0;

  while (true) {
    try {
      return await attemptDownload(url, destPath);
    } catch (err) {
      const isRetryable =
        err.statusCode === 429 || (err.statusCode >= 500 && err.statusCode < 600);

      if (!isRetryable || attempt >= maxRetries) {
        throw err;
      }

      attempt++;
      // Exponential backoff, capped at 60s: 3s, 6s, 12s, 24s, 48s, 60s...
      const waitMs = Math.min(60000, 3000 * Math.pow(2, attempt - 1));
      console.log(
        `  ↻ Rate-limited (status ${err.statusCode}), retrying in ${waitMs / 1000}s... (attempt ${attempt}/${maxRetries})`
      );
      await sleep(waitMs);
    }
  }
}

/**
 * Ensures the save directory exists, creating it (recursively) if needed.
 */
function ensureDirExists(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`Created directory: ${dir}`);
  }
}

// ── Main ────────────────────────────────────────────────

async function main() {
  ensureDirExists(SAVE_DIR);

  console.log(`Downloading ${images.length} images to ${SAVE_DIR}\n`);

  let successCount = 0;
  let failCount = 0;

  for (const [index, image] of images.entries()) {
    const destPath = path.join(SAVE_DIR, image.filename);
    const label = `[${index + 1}/${images.length}] ${image.filename}`;

    try {
      const originalUrl = toOriginalUrl(image.url);
      await downloadFile(originalUrl, destPath);
      console.log(`✔ ${label} — saved`);
      successCount++;
    } catch (err) {
      console.error(`✘ ${label} — FAILED: ${err.message}`);
      failCount++;
    }

    // Small pause between requests to be polite to Wikimedia's servers.
    if (index < images.length - 1) {
      await sleep(2500);
    }
  }

  console.log(`\nDone. ${successCount} succeeded, ${failCount} failed.`);
}

main();