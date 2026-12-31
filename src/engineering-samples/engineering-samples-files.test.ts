import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
for (const lang of ['vi','en']) {
  const html = readFileSync(lang + '/engineering-samples/index.html','utf8');
  const section = html.match(/<section class="hl-es-files"[^>]*>([\s\S]*?)<\/section>/)?.[1] || '';
  const links = section.match(/<a [^>]*>/g) || [];
  assert.equal(links.length,4);
  for (const [key, ext] of Object.entries({Portfolio:'pdf', Review:'pdf', Engineering:'xlsx', CSV:'zip'})) {
    const url = '/engineering-samples/HaiLam-' + key + '-' + lang.toUpperCase() + '-R01.' + ext;
    assert.ok(links.some(link => link.includes('href="' + url + '"') && link.includes('download=')));
    assert.equal(readFileSync('public'+url).subarray(0,2).toString(), ext === 'pdf' ? '%P' : 'PK');
  }
}
