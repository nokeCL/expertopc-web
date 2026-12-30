import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { labels } from './labels.mjs';
import { studioCopy } from './studio-copy.mjs';
import { menuCopy } from './menu-copy.mjs';
import { pieceKits } from './menu.mjs';
import { donationCopy, DONATION_LINKS } from './donation-copy.mjs';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const codes = [...html.matchAll(/<option value="([^"]+)"/g)].map(m => m[1]);
test('all homepage labels, game content and form states exist in all 18 locales', () => {
  assert.equal(new Set(codes).size, 18);
  const keys = [...html.matchAll(/data-i18n(?:-aria)?="([^"]+)"/g)].map(m => m[1]);
  for (const code of codes) {
    const donation = Object.fromEntries(Object.entries(donationCopy[code]).map(([key,val]) =>
      ['donation'+key[0].toUpperCase()+key.slice(1),val]));
    const text = {...labels[code], ...studioCopy[code], ...menuCopy[code], ...donation};
    for (const key of ['openSet', 'selectSet']) assert.ok(text[key].includes('{name}'), code+'.'+key);
    for (const key of [...keys, 'sending','waiting','sendError','formPending','messageAccepted','copied','copiedError','pauseSlides','resumeSlides'])
      assert.ok(text[key]?.trim(),code+'.'+key);
  }
});

test('the main project, the six direct game links, shop, support and archived project are distinct', () => {
  const root = 'https://gridmatechess.com/app/';
  assert.match(html, /<h1 [^>]*>GridMate <span>Chess<\/span>/);
  assert.match(html, /data-i18n="paused">En pausa<\/span>[\s\S]{0,50}FWD OPERATORS/);
  for(const dest of ['play','minigames','gridcoins','feedback','updates'])
    assert.ok([...html.matchAll(/<a [^>]*data-gridmate[^>]*>/g)].some(([link]) => link.includes('href="'+root+dest+'"')),dest);
  assert.deepEqual([...html.matchAll(/href="https:\/\/gridmatechess\.com\/app\/minigames\/([^"]+)"/g)].map(m=>m[1]),
    ['checkers','pets-play-chess','solitaire','checkmate-move','frontline-soldiers','kings-march']);
  assert.equal(html.match(/class="illustration"/g).length, 6);
  for(const [,src] of html.matchAll(/(?:src|srcset|href)="(\/[^"#]+)"/g))
    assert.ok(existsSync(new URL('.'+src,import.meta.url)),src);
  assert.doesNotMatch(html,/prototipos vivos|Beta 0\.|gridmate-011-news|<iframe/i);
  const support = html.slice(html.indexOf('id="apoyar"'));
  for(const link of DONATION_LINKS) assert.ok(support.includes(link.url));
  assert.ok(!support.includes('href="'+root+'gridcoins'));
});

test('cards have short captions and retain their full carousel copy', () => {
  const cards = [...html.matchAll(/<a class="game [^"]+" [^>]*data-game="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
  assert.equal(cards.length, 6);
  for (const [,id,card] of cards) {
    assert.ok(card.includes('id="'+id+'-name"'));
    assert.ok(card.includes('id="'+id+'-play"'));
    const hint = card.match(/<p [^>]*data-i18n="(hint\w+)"/)[1];
    for (const code of codes) {
      assert.ok(menuCopy[code][hint]);
      assert.ok(studioCopy[code][id] || labels[code][id], code+'.'+id);
    }
  }
});

test('the GridCoins display opens on Crown & Bone and has six local pieces', () => {
  assert.equal(new Set(pieceKits.map(kit => kit.id)).size, 6);
  assert.equal(pieceKits[1].id, 'crown-bone');
  assert.equal(html.match(/cosmetics\?category=pieceKits&amp;item=crown-bone"/g).length, 2);
  for (const {id} of pieceKits) {
    const data = readFileSync(new URL('./art/menu/'+id+'.webp', import.meta.url));
    assert.equal(data.toString('ascii',8,12),'WEBP',id);
    assert.equal(data.readUInt32LE(4)+8,data.length,id);
  }
});

test('public direct contact and the form go to the same mailbox', () => {
  const email = html.match(/href="mailto:([^"]+)"/)[1];
  assert.ok(html.includes('action="https://formsubmit.co/'+email+'"'));
  assert.doesNotMatch(html,/contacto=enviado/);
});

test('featured art is local and the first image links to the playable GridMate app without JavaScript', () => {
  assert.match(html, /class="game-preview" href="https:\/\/gridmatechess.com\/app\/play"/);
  assert.doesNotMatch(html, /class="piece (horse|king|black|white)"/);
  const games = [...html.matchAll(/<div class="card-content">\s*<h3 id="([a-z]+)-name"/g)].map(m=>m[1]);
  assert.equal(games.length, 6);
  for (const key of ['lotus', ...games]) {
    const data = readFileSync(new URL('./art/' + key + '-game.webp', import.meta.url));
    assert.equal(data.toString('ascii',8,12),'WEBP');
  }
  for (const key of ['chess', ...games]) {
    for (const suffix of ['-sm', '']) {
      const file = './art/previews/' + key + suffix + '.webp';
      const image = readFileSync(new URL(file, import.meta.url));
      assert.equal(image.toString('ascii', 8, 12), 'WEBP', file);
      assert.equal(image.readUInt32LE(4) + 8, image.length, file + ' is truncated');
    }
  }
});

test('the kitchen and tray have complete local assets for both screen sizes', () => {
  const images = [...html.matchAll(/<picture class="(kitchen|tray)"[^>]*>([\s\S]*?)<\/picture>/g)];
  assert.equal(images.length, 2);
  for (const [,name,body] of images) {
    const sources = [...body.matchAll(/(?:srcset|src)="([^"]+)"/g)].map(m => m[1]);
    assert.equal(new Set(sources).size, 2, name);
    for (const path of sources) {
      const asset = readFileSync(new URL('.'+path, import.meta.url));
      assert.equal(asset.toString('ascii',8,12), 'WEBP');
      assert.equal(asset.readUInt32LE(4)+8, asset.length, path);
      if (name === 'tray') assert.ok(asset.includes('ALPH'), 'transparent tray ' + path);
    }
  }
});

test('the footer attributes the four public game profiles separately from the studio channel', () => {
  const section = html.split('id="redes"')[1].split('</section>')[0];
  assert.deepEqual([...section.matchAll(/href="([^"]+)"/g)].map(m => m[1]), [
    'https://www.youtube.com/@GridMateChess/',
    'https://www.instagram.com/gridmatechess/',
    'https://www.tiktok.com/@gridmate.chess/',
    'https://www.facebook.com/profile.php?id=61597968087205',
  ]);
  for (const code of codes) assert.match(studioCopy[code].gridmateSocial, /GridMate Chess/);
  assert.equal(section.match(/aria-label="[^"]+ · GridMate Chess"/g).length, 4);
  assert.ok(html.includes('href="https://www.youtube.com/@nokegamesCL"'));
});
