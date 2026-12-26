import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';
/** Raster icons from the SVG sources: favicon.ico for clients that request it, a PNG touch icon for iOS. */
const dir = process.argv[2] || '.';
const touch = await sharp(readFileSync(`${dir}/public/apple-touch-icon.svg`), { density: 600 }).resize(180, 180).flatten({ background: '#1E40AF' }).png({ compressionLevel: 9 }).toBuffer();
writeFileSync(`${dir}/public/apple-touch-icon.png`, touch);
// ICO with embedded PNG images (supported by every current browser).
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(readFileSync(`${dir}/public/favicon.svg`), { density: 600 }).resize(s, s).png({ compressionLevel: 9 }).toBuffer()));
const header = Buffer.alloc(6); header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = sizes.map((s, i) => { const e = Buffer.alloc(16); e.writeUInt8(s, 0); e.writeUInt8(s, 1); e.writeUInt8(0, 2); e.writeUInt8(0, 3); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(pngs[i].length, 8); e.writeUInt32LE(offset, 12); offset += pngs[i].length; return e; });
writeFileSync(`${dir}/public/favicon.ico`, Buffer.concat([header, ...entries, ...pngs]));
console.log('apple-touch-icon.png', touch.length, 'favicon.ico', offset);
