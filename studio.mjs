import { studioCopy } from './studio-copy.mjs';
import { labels } from './labels.mjs';
import { donationCopy } from './donation-copy.mjs';
import { setupFeatured } from './featured.mjs';
import { menuCopy } from './menu-copy.mjs';
import { setupShowcase } from './menu.mjs';

const storageKey = 'nokegames.language';
const $ = selector => document.querySelector(selector);
const selector = $('#language-select');
const menu = $('#sections');
const burger = $('.burger');
const form = $('form');
const submit = form.querySelector('button[type=submit]');
const status = $('#send-status');
const copyStatus = $('#copy-status');
const email = $('.mail a');
const draft = $('#draft');
const mailbox = email.href;
const localizeFeatured = setupFeatured($('.hero'), document.querySelectorAll('.game-grid .game'));
const localizeShelf = setupShowcase($('#gridcoins'));
let strings;

function renderStatus(element, key = '') {
  element.dataset.status = key;
  element.textContent = strings[key] || '';
}

function translate(lang) {
  const donations = Object.entries(donationCopy[lang]).map(([key, text]) =>
    ['donation' + key[0].toUpperCase() + key.slice(1), text]
  );
  strings = { ...labels[lang], ...studioCopy[lang], ...menuCopy[lang], ...Object.fromEntries(donations) };
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = 'Noke Games | GridMate Chess · ' + strings.games;
  $('meta[name="description"]').content = strings.focus + ' ' + strings.heroLead;
  selector.value = lang;
  for (const node of document.querySelectorAll('[data-i18n]')) node.textContent = strings[node.dataset.i18n];
  for (const node of document.querySelectorAll('[data-i18n-aria]')) node.setAttribute('aria-label', strings[node.dataset.i18nAria]);
  for (const link of document.querySelectorAll('[data-gridmate],[data-archive]')) {
    const target = new URL(link.href);
    target.searchParams.set('lang', lang);
    link.href = target.href;
  }
  localizeFeatured(strings);
  localizeShelf(strings);
  for (const node of [status, copyStatus]) renderStatus(node, node.dataset.status);
}

const requested = new URLSearchParams(location.search).get('lang');
let saved;
try { saved = localStorage.getItem(storageKey); } catch { /* Browser storage can be disabled. */ }
translate([requested, saved, navigator.language, 'es']
  .map(lang => lang?.split('-')[0].toLowerCase())
  .find(lang => Object.hasOwn(studioCopy, lang)));
selector.addEventListener('change', () => {
  translate(selector.value);
  try { localStorage.setItem(storageKey, selector.value); } catch { /* Still effective for this visit. */ }
  const url = new URL(location.href);
  url.searchParams.set('lang', selector.value);
  history.replaceState(null, '', url);
});

// Keep links from previous releases and the previous studio page usable.
if (/^#gridmate-(?:(?:011-|010-|080-|061-)?news|story)$/.test(location.hash)) {
  location.replace($('[data-archive]').href + location.hash);
} else if (['#proyectos', '#intencion'].includes(location.hash)) {
  location.replace('#estudio');
}

function showMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
}

function currentSection() {
  for (const link of menu.querySelectorAll('a')) {
    if (link.hash === (location.hash || '#inicio')) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

currentSection();
window.addEventListener('hashchange', currentSection);
burger.addEventListener('click', () => {
  showMenu(!menu.classList.contains('open'));
  if (menu.classList.contains('open')) menu.querySelector('a').focus();
});
document.addEventListener('click', event => {
  if (!burger.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    showMenu(false);
    burger.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!menu.contains(event.target) && event.target !== burger) showMenu(false);
});

$('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(email.textContent.trim());
    renderStatus(copyStatus, 'copied');
  } catch {
    const range = document.createRange();
    range.selectNodeContents(email);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    renderStatus(copyStatus, 'copiedError');
  }
});

// Only the visitor's chosen mail application receives this draft.
function updateDraft() {
  const {name, email:sender, message} = Object.fromEntries(new FormData(form));
  const body = [message.trim(), name.trim(), sender.trim()].filter(Boolean).join('\r\n\r\n');
  draft.href = email.href = body
    ? mailbox + '?subject=Noke%20Games&body=' + encodeURIComponent(body)
    : mailbox;
}

form.addEventListener('input', () => {
  updateDraft();
  if (!submit.disabled) renderStatus(status);
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submit.disabled) return;
  const fields = Object.fromEntries(new FormData(form));
  for (const name of ['name','email','message']) fields[name] = fields[name].trim();
  if (fields._honey || !fields.name || fields.message.length < 10 || !form.checkValidity()) {
    renderStatus(status, 'formPending');
    return;
  }
  submit.disabled = true;
  draft.hidden = true;
  updateDraft();
  renderStatus(status, 'sending');
  const controller = new AbortController();
  // Delivery can precede the provider's response. Keep one request in flight.
  const slowNotice = setTimeout(() => renderStatus(status, 'waiting'), 12000);
  const timeout = setTimeout(() => controller.abort(), 90000);
  const editable = [...form.querySelectorAll('input:not([hidden]),textarea')];
  for (const field of editable) field.readOnly = true;
  try {
    const endpoint = new URL(form.action);
    endpoint.pathname = '/ajax' + endpoint.pathname;
    const response = await fetch(endpoint, {
      method: 'POST', headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(fields), signal: controller.signal
    });
    const receipt = await response.json();
    if (!response.ok || ![true, 'true'].includes(receipt.success) || /activat|confirm your email/i.test(receipt.message)) {
      throw new Error('Missing delivery confirmation');
    }
    form.reset();
    updateDraft();
    renderStatus(status, 'messageAccepted');
  } catch {
    renderStatus(status, 'sendError');
    draft.hidden = false;
  } finally {
    clearTimeout(slowNotice);
    clearTimeout(timeout);
    submit.disabled = false;
    for (const field of editable) field.readOnly = false;
  }
});
