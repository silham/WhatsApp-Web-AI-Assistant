/**
 * Reads and writes the assistant's configuration in chrome.storage.sync.
 *
 * Keys, models and base URLs are stored per provider rather than as one active
 * value, so switching from, say, OpenAI to Groq and back does not make the user
 * paste a key again. Only the *selected* provider is a single setting.
 *
 * Versions up to 1.2.0 stored a single `geminiApiKey`; `load()` folds that into
 * the new shape on first read and `save()` clears it, so an upgrade is silent.
 *
 * Shared by the content script, the background worker, the popup and the tests.
 */
(function (root, factory) {
  const api = factory(root);

  if (root) {
    root.AISettings = api;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  const providers = (root && root.LLMProviders) ||
    (typeof require === 'function' ? require('./providers.js') : null);

  const DEFAULT_SYSTEM_INSTRUCTIONS =
    'You are a helpful AI assistant that generates appropriate responses for ' +
    'WhatsApp conversations. Keep responses natural, conversational, and ' +
    'contextually relevant.';

  const STORAGE_KEYS = [
    'aiProvider',
    'aiApiKeys',
    'aiModels',
    'aiBaseUrls',
    'systemInstructions',
    'uiLanguage',
    'contextMode',
    'contextCount',
    // Legacy, read once and migrated away
    'geminiApiKey'
  ];

  /** A whole number of messages between 1 and 500; 50 when unset or nonsense. */
  function contextCount(value) {
    const count = Math.floor(Number(value));
    return count >= 1 ? Math.min(count, 500) : 50;
  }

  function asObject(value) {
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  }

  /**
   * Normalises whatever is in storage - including the pre-1.3 layout - into the
   * shape the rest of the extension expects.
   */
  function fromStored(stored) {
    const raw = asObject(stored);
    const apiKeys = Object.assign({}, asObject(raw.aiApiKeys));

    // Pre-1.3 installs only ever had a Gemini key.
    let migrated = false;
    if (raw.geminiApiKey && !apiKeys.gemini) {
      apiKeys.gemini = raw.geminiApiKey;
      migrated = true;
    }

    const provider = providers.get(raw.aiProvider).id;

    return {
      provider,
      language: raw.uiLanguage || '',
      contextMode: raw.contextMode === 'days' ? 'days' : 'count',
      contextCount: contextCount(raw.contextCount),
      apiKeys,
      models: asObject(raw.aiModels),
      baseUrls: asObject(raw.aiBaseUrls),
      systemInstructions: raw.systemInstructions || DEFAULT_SYSTEM_INSTRUCTIONS,
      migrated
    };
  }

  function toStored(settings) {
    return {
      uiLanguage: settings.language || '',
      contextMode: settings.contextMode === 'days' ? 'days' : 'count',
      contextCount: contextCount(settings.contextCount),
      aiProvider: settings.provider,
      aiApiKeys: asObject(settings.apiKeys),
      aiModels: asObject(settings.models),
      aiBaseUrls: asObject(settings.baseUrls),
      systemInstructions: settings.systemInstructions || DEFAULT_SYSTEM_INSTRUCTIONS
    };
  }

  /** The three per-provider values, resolved for whichever provider is active. */
  function activeConfig(settings, providerId) {
    const id = providerId || settings.provider;
    return {
      provider: id,
      apiKey: (settings.apiKeys && settings.apiKeys[id]) || '',
      model: providers.resolveModel(id, settings.models && settings.models[id]),
      baseUrl: providers.resolveBaseUrl(id, settings.baseUrls && settings.baseUrls[id])
    };
  }

  async function load() {
    const stored = await chrome.storage.sync.get(STORAGE_KEYS);
    const loaded = fromStored(stored);
    const i18n = root && root.I18n;
    if (i18n) i18n.setLanguage(loaded.language || i18n.detect());
    return loaded;
  }

  async function save(settings) {
    await chrome.storage.sync.set(toStored(settings));

    // The migration is only complete once the new layout is on disk.
    await chrome.storage.sync.remove('geminiApiKey');
  }

  return {
    DEFAULT_SYSTEM_INSTRUCTIONS,
    STORAGE_KEYS,
    contextCount,
    fromStored,
    toStored,
    activeConfig,
    load,
    save
  };
});
