import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const images=JSON.parse(fs.readFileSync('src/data/celestial-images.json','utf8'));
assert.equal(images.length,7);assert.equal(new Set(images.map(i=>i.id)).size,7);
assert.deepEqual(images,JSON.parse(fs.readFileSync('public/images/CELESTIAL-CREDITS.json','utf8')));
for(const image of images){
 assert(image.credit&&image.retrieved&&image.source.startsWith('https://science.nasa.gov/'));
 const bytes=fs.readFileSync('public/'+image.file);
 assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),image.sha256,image.id);
 assert(bytes.length>10000&&bytes.length<3000000,image.id+' rendition size');
}
console.log('Verified seven local backgrounds, credits, matching manifests and SHA-256 hashes.');
