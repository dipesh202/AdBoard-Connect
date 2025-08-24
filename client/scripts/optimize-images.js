/*
Optimizes images in client/public by generating WebP variants and responsive sizes.
- Input types: .jpg, .jpeg, .png
- Outputs: filename.webp (compressed), filename-400.webp, filename-800.webp, filename-1200.webp when applicable
*/

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');

const VALID_EXT = new Set(['.jpg', '.jpeg', '.png']);
const TARGET_WIDTHS = [400, 800, 1200];

async function fileExists(p) {
	try {
		await fs.promises.access(p, fs.constants.F_OK);
		return true;
	} catch {
		return false;
	}
}

async function processImage(absPath) {
	const ext = path.extname(absPath).toLowerCase();
	if (!VALID_EXT.has(ext)) return;

	const dir = path.dirname(absPath);
	const base = path.basename(absPath, ext);
	const outMain = path.join(dir, `${base}.webp`);

	try {
		const img = sharp(absPath, { failOnError: false });
		const meta = await img.metadata();
		const width = meta.width || 0;

		if (!(await fileExists(outMain))) {
			await img.webp({ quality: 72 }).toFile(outMain);
			console.log('Created', path.relative(PUBLIC_DIR, outMain));
		}

		for (const w of TARGET_WIDTHS) {
			if (width && width < w) continue;
			const out = path.join(dir, `${base}-${w}.webp`);
			if (await fileExists(out)) continue;
			await sharp(absPath, { failOnError: false })
				.resize({ width: w, withoutEnlargement: true })
				.webp({ quality: 72 })
				.toFile(out);
			console.log('Created', path.relative(PUBLIC_DIR, out));
		}
	} catch (e) {
		console.warn('Skip (error):', absPath, e.message);
	}
}

async function walk(dir) {
	const entries = await fs.promises.readdir(dir, { withFileTypes: true });
	for (const entry of entries) {
		const p = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			await walk(p);
		} else {
			await processImage(p);
		}
	}
}

(async () => {
	console.log('Optimizing images in', PUBLIC_DIR);
	await walk(PUBLIC_DIR);
	console.log('Done.');
})(); 