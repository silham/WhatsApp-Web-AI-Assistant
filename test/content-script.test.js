'use strict';

/**
 * Loads the content scripts the way Chrome does - in one shared isolated world,
 * in the order manifest.json lists them - and checks the wiring holds.
 *
 * This is a smoke test, not a test of the UI: it guards against `lib/` files
 * being reordered, renamed or dropped from the manifest, which would leave
 * content.js referencing a global that no longer exists.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
const contentScript = manifest.content_scripts[0];

/** A DOM and chrome.* stub just deep enough for the scripts to finish loading. */
function createIsolatedWorld() {
  const noop = () => {};
  const element = {
    classList: { contains: () => false, add: noop, remove: noop },
    style: {},
    textContent: '',
    parentElement: null,
    appendChild: noop,
    removeChild: noop,
    addEventListener: noop,
    setAttribute: noop,
    getAttribute: () => null,
    querySelector: () => null,
    querySelectorAll: () => [],
    contains: () => false
  };

  const document = {
    readyState: 'complete',
    body: element,
    documentElement: element,
    createElement: () => ({ ...element }),
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener: noop,
    getElementById: () => null
  };

  const sent = [];
  const chrome = {
    storage: {
      sync: { get: async () => ({}), set: async () => {}, remove: async () => {} },
      local: { get: async () => ({}), set: async () => {} }
    },
    runtime: {
      onMessage: { addListener: noop },
      getURL: (p) => p,
      // Every provider call goes through the background worker; record them.
      sendMessage: async (message) => {
        sent.push(message);
        if (message.action === 'checkHostPermission') return { granted: true };
        return { ok: true, text: 'Generated reply' };
      }
    },
    tabs: { query: noop, sendMessage: noop }
  };
  chrome.runtime.sent = sent;

  const sandbox = {
    document,
    chrome,
    console: { log: noop, warn: noop, error: noop },
    setTimeout: () => 0,
    clearTimeout: noop,
    setInterval: () => 0,
    clearInterval: noop,
    fetch: async () => ({ ok: true, json: async () => ({}) }),
    Intl,
    MutationObserver: class { observe() {} disconnect() {} },
    location: { href: 'https://web.whatsapp.com/' },
    navigator: { clipboard: { writeText: async () => {} } }
  };

  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.self = sandbox;

  return vm.createContext(sandbox);
}

test('the manifest lists lib/timestamps.js before content.js', () => {
  const files = contentScript.js;
  assert.ok(
    files.indexOf('lib/timestamps.js') !== -1,
    'lib/timestamps.js must be registered as a content script'
  );
  assert.ok(
    files.indexOf('lib/timestamps.js') < files.indexOf('content.js'),
    'lib/timestamps.js must load before content.js, which depends on it'
  );
});

test('background.js injects the same files, in the same order', () => {
  const background = fs.readFileSync(path.join(ROOT, 'background.js'), 'utf8');
  for (const file of contentScript.js) {
    assert.ok(
      background.includes(`'${file}'`),
      `background.js should inject ${file}, matching manifest.json`
    );
  }
});

test('the content scripts load together and expose the timestamp helpers', () => {
  const context = createIsolatedWorld();

  for (const file of contentScript.js) {
    const source = fs.readFileSync(path.join(ROOT, file), 'utf8');
    vm.runInContext(source, context, { filename: file });
  }

  assert.equal(typeof context.WhatsAppTimestamps, 'object');
  assert.equal(typeof context.WhatsAppTimestamps.sortMessagesChronologically, 'function');
  assert.ok(context.whatsappAI, 'content.js should have instantiated WhatsAppAI');
});

test('the assistant delegates sorting to the shared module', () => {
  const context = createIsolatedWorld();

  for (const file of contentScript.js) {
    const source = fs.readFileSync(path.join(ROOT, file), 'utf8');
    vm.runInContext(source, context, { filename: file });
  }

  const sorted = context.whatsappAI.sortMessagesChronologically([
    { timestamp: '2:27 PM, 8/21/2026', text: 'later' },
    { timestamp: '12:59 AM, 7/29/2026', text: 'earlier' }
  ]);

  assert.deepEqual(sorted.map((m) => m.text), ['earlier', 'later']);
});

test('the assistant asks the background worker instead of fetching itself', async () => {
  const context = createIsolatedWorld();

  for (const file of contentScript.js) {
    const source = fs.readFileSync(path.join(ROOT, file), 'utf8');
    vm.runInContext(source, context, { filename: file });
  }

  const text = await context.whatsappAI.callProvider('Alice: hi');
  assert.equal(text, 'Generated reply');

  const request = context.chrome.runtime.sent.find((m) => m.action === 'generateResponse');
  assert.ok(request, 'the content script should message the worker, not call fetch');
  assert.equal(request.data.provider, 'gemini', 'a fresh profile falls back to the default provider');
  assert.ok(request.data.systemPrompt, 'the system instructions should travel as their own field');
  assert.match(request.data.userPrompt, /Alice: hi/);
});

test('a worker error surfaces as a message the user can read', async () => {
  const context = createIsolatedWorld();
  context.chrome.runtime.sendMessage = async () => ({ ok: false, error: 'OpenAI rejected the API key.' });

  for (const file of contentScript.js) {
    const source = fs.readFileSync(path.join(ROOT, file), 'utf8');
    vm.runInContext(source, context, { filename: file });
  }

  await assert.rejects(
    () => context.whatsappAI.callProvider('Alice: hi'),
    /rejected the API key/
  );
});

test('a cancelled instructions dialog sends nothing to the provider', async () => {
  const context = createIsolatedWorld();

  for (const file of contentScript.js) {
    const source = fs.readFileSync(path.join(ROOT, file), 'utf8');
    vm.runInContext(source, context, { filename: file });
  }

  await new Promise((resolve) => setImmediate(resolve)); // let init() finish loading settings
  const assistant = context.whatsappAI;
  assistant.settings.apiKeys = { gemini: 'AIzaTest' };
  assistant.showNotification = () => {};
  assistant.collectContext = async () => [{ timestamp: '1:00 PM, 1/1/2026', sender: 'Alice', text: 'hi' }];
  const generations = () => context.chrome.runtime.sent.filter((m) => m.action === 'generateResponse').length;

  assistant.showInstructionsDialog = async () => null;
  await assistant.generateResponse();
  assert.equal(generations(), 0);

  // An empty instruction is still a request to generate.
  assistant.showInstructionsDialog = async () => '';
  assistant.displayAIResponse = () => {};
  await assistant.generateResponse();
  assert.equal(generations(), 1);
});

/** Loads the scripts and fakes a chat that reveals older messages on each scroll up. */
async function fakeChat(ages) {
  const context = createIsolatedWorld();
  for (const file of contentScript.js) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), context, { filename: file });
  }
  await new Promise((resolve) => setImmediate(resolve));

  const assistant = context.whatsappAI;
  const stamp = (daysAgo) => {
    const d = new Date(Date.now() - daysAgo * 86400000);
    return `12:00, ${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  };
  // ages[0] is the newest message; two are on screen, one more per scroll.
  let visible = 2;
  let top = 1000;
  const scroller = {
    clientHeight: 100,
    scrollHeight: 1000,
    get scrollTop() { return top; },
    set scrollTop(value) { if (value < top) visible += 1; top = value; }
  };
  const chat = { title: 'Alice' };
  assistant.getCurrentChatId = () => chat.title;
  assistant.getScroller = () => scroller;
  assistant.sleep = async () => {};
  assistant.scanVisibleMessages = () => ages.slice(0, visible)
    .map((age, i) => ({ timestamp: stamp(age), sender: chat.title, text: `${chat.title} ${i}`, domOrder: -i }));

  return { assistant, chat };
}

test('context scrolls up until the requested number of messages is loaded', async () => {
  const { assistant } = await fakeChat([0, 0, 0, 0, 0, 0, 0, 0]);
  assistant.settings.contextCount = 5;

  assert.equal((await assistant.collectContext()).length, 5);
});

test('context can be everything from yesterday and today', async () => {
  const { assistant } = await fakeChat([0, 0, 0, 1, 1, 3, 4, 5]);
  assistant.settings.contextMode = 'days';

  assert.equal((await assistant.collectContext()).length, 5);
});

test('messages of a previously open chat never reach the next one', async () => {
  const { assistant, chat } = await fakeChat([0, 0]);
  await assistant.collectContext();

  chat.title = 'Bob';
  for (const messages of [await assistant.extractMessages(), await assistant.collectContext()]) {
    assert.deepEqual([...new Set(messages.map((m) => m.sender))], ['Bob']);
  }
});
