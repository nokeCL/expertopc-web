import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {translations,languages} from './translations.mjs';
import {release011Copy} from './gridmate-release-011.mjs';
import {release010Copy,SOLITAIRE_GAMEPIX_URL,CHECKMATE_GAMEPIX_URL} from './gridmate-release-010.mjs';
const html=readFileSync(new URL('./archivo.html',import.meta.url),'utf8');
test('the archive preserves 0.11 and 0.10 in all 18 languages alongside earlier articles',()=>{
 assert.equal(languages.length,18);
 for(const {code} of languages){
  const c=release010Copy[code];assert.ok(c);
  for(const [key,value] of Object.entries(c))assert.equal(translations[code]['release010'+key[0].toUpperCase()+key.slice(1)],value);
  for(const [key,value] of Object.entries(release011Copy[code]))assert.equal(translations[code]['release011'+key[0].toUpperCase()+key.slice(1)],value);
 }
 assert.ok(html.indexOf('id="gridmate-010-news"')<html.indexOf('id="gridmate-080-news"'));
 for(const id of ['gridmate-011-news','gridmate-010-news','gridmate-080-news','gridmate-news','gridmate-061-news']) {
  assert.ok(html.includes(`id="${id}"`));
  assert.ok(html.includes(`href="#${id}"`));
 }
 assert.match(html,/GRIDMATE CHESS · 0\.11 · <time datetime="2026-12-21"/);
 assert.ok(html.includes('datetime="2026-12-09"'));
 assert.equal(SOLITAIRE_GAMEPIX_URL,'https://www.gamepix.com/play/gridmate-solitaire');assert.equal(CHECKMATE_GAMEPIX_URL,null);
 assert.doesNotMatch(html,/gamepix\.com\/play\/[^" ]*checkmate/);
 assert.doesNotMatch(html,/gridmate-chess\.(pages\.dev|vercel\.app)/);
 assert.ok(html.includes('https://gridmatechess.com/app/leaderboard?ranking=checkmate'));
});
test('the cover is preserved without an attribution caption and GridCoins integration is clear',()=>{
 const png=readFileSync(new URL('./gridmate-010-holly-grove.png',import.meta.url));
 assert.equal(png.readUInt32BE(16),1672);assert.equal(png.readUInt32BE(20),941);
 assert.ok(html.includes('src="/gridmate-010-holly-grove.png" width="1672" height="941" loading="lazy"'));
 assert.ok(html.includes('src="/gridcoin.webp"'));
 assert.doesNotMatch(html,/<figcaption[^>]*release010PosterAlt|shared GridCoins|supplied by the creator/);
 assert.match(release010Copy.es.body,/GridCoins integrados en los juegos/);
 assert.match(release010Copy.en.body,/GridCoins integrated into the games/);
 assert.match(readFileSync(new URL('./release-010.css',import.meta.url),'utf8'),/height:auto/);
});
