/**
 * Interface translations, switchable at runtime from the settings modal
 * (chrome.i18n only follows the browser's own language).
 *
 * The English text is the key, so a missing translation falls back to it.
 */
(function (root, factory) {
  const api = factory();

  if (root) {
    root.I18n = api;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const PL = {
    'The chat changed while messages were loading':
      'Czat się zmienił w trakcie wczytywania',
    'Context sent to the AI:':
      'Kontekst wysyłany do AI:',
    'Last messages':
      'Ostatnie wiadomości',
    'Everything from yesterday and today':
      'Wszystko z wczoraj i dzisiaj',
    'Number of messages:':
      'Liczba wiadomości:',
    'Instructions for Next Message':
      'Wskazówki do odpowiedzi',
    'AI Generated Response':
      'Propozycja odpowiedzi',
    'AI Assistant Settings':
      'Ustawienia asystenta AI',
    'Provide specific instructions for how the AI should respond to this conversation (optional):':
      'Napisz, jak AI ma odpowiedzieć w tej rozmowie (opcjonalnie):',
    'Cancel':
      'Anuluj',
    'Generate':
      'Generuj',
    'Copy to Clipboard':
      'Kopiuj',
    'Insert into Chat':
      'Wstaw do czatu',
    'AI Provider:':
      'Dostawca AI:',
    'API Key:':
      'Klucz API:',
    'Load models from provider':
      'Pobierz listę modeli',
    'API Base URL:':
      'Adres API (base URL):',
    'System Instructions:':
      'Instrukcje systemowe:',
    'Test API Connection:':
      'Test połączenia z API:',
    'Test Connection':
      'Sprawdź połączenie',
    'Save Settings':
      'Zapisz',
    '📤 Export Conversation':
      '📤 Eksportuj rozmowę',
    '🤖 Generate AI Response':
      '🤖 Zaproponuj odpowiedź',
    '📜 Load Full History':
      '📜 Wczytaj całą historię',
    '🗑️ Clear Cache':
      '🗑️ Wyczyść pamięć',
    '⚙️ Settings':
      '⚙️ Ustawienia',
    '👔 Professional':
      '👔 Profesjonalnie',
    '😊 Friendly':
      '😊 Przyjaźnie',
    '⚡ Brief':
      '⚡ Krótko',
    '🎨 Creative':
      '🎨 Kreatywnie',
    '🛠️ Support Agent':
      '🛠️ Obsługa klienta',
    '🌐 Translator':
      '🌐 Tłumacz',
    'Example: Be more formal, focus on technical details, be encouraging, etc.':
      'Np. bardziej formalnie, skup się na szczegółach technicznych, zachęć go...',
    'Enter custom instructions for the AI...':
      'Wpisz własne instrukcje dla AI...',
    'Leave blank to use the provider\'s default.':
      'Puste pole = domyślny model dostawcy.',
    '<strong>Instructions for the AI:</strong> Define how the AI should behave, its personality, tone, or specific guidelines.':
      'Określ, jak AI ma się zachowywać: charakter, ton, zasady.',
    '<strong>Examples:</strong>':
      '<strong>Przykłady:</strong>',
    '• "Always respond in a friendly and professional manner"':
      '• „Odpowiadaj życzliwie i profesjonalnie”',
    '• "Keep responses brief and to the point"':
      '• „Pisz krótko i na temat”',
    '• "Act as a customer support agent for my business"':
      '• „Jesteś obsługą klienta mojej firmy”',
    '• "Respond in Spanish and be very enthusiastic"':
      '• „Odpowiadaj po hiszpańsku i z entuzjazmem”',
    '🎯 Preset Instructions (Click to expand)':
      '🎯 Gotowe instrukcje (rozwiń)',
    'You are a professional AI assistant. Always respond in a formal, respectful, and business-appropriate manner. Use proper grammar and avoid casual language or emojis.':
      'Jesteś profesjonalnym asystentem. Odpowiadaj formalnie, z szacunkiem i rzeczowo. Dbaj o poprawność, bez potocznego języka i emoji.',
    'You are a friendly and warm AI assistant. Use a conversational tone, be approachable, and feel free to use appropriate emojis. Make responses feel personal and caring.':
      'Jesteś ciepłym, przyjaznym asystentem. Odpowiadaj swobodnie i serdecznie, możesz używać pasujących emoji.',
    'You are a concise AI assistant. Always keep responses short, direct, and to the point. Avoid lengthy explanations unless specifically asked. Maximum 1-2 sentences per response.':
      'Odpowiadaj krótko i na temat, maksymalnie 1-2 zdania.',
    'You are a creative and imaginative AI assistant. Feel free to be innovative, suggest unique ideas, and use creative language. Think outside the box and offer original perspectives.':
      'Jesteś kreatywnym asystentem. Proponuj nieoczywiste pomysły i baw się językiem.',
    'You are a helpful customer support agent. Be patient, understanding, and solution-focused. Always try to resolve issues and provide clear, actionable guidance. Ask clarifying questions when needed.':
      'Jesteś obsługą klienta. Odpowiadaj cierpliwie i konkretnie, proponuj rozwiązanie, w razie potrzeby dopytaj.',
    'You are a helpful translation assistant. When someone writes in a language other than English, provide the translation and respond appropriately in their language. If they write in English, respond in English.':
      'Jesteś tłumaczem. Gdy ktoś pisze w obcym języku, podaj polskie tłumaczenie i zaproponuj odpowiedź w jego języku.',
    'WhatsApp AI Assistant activated!':
      'Asystent AI włączony',
    'Loading full conversation history...':
      'Wczytuję całą historię rozmowy...',
    'Failed to load full conversation history':
      'Nie udało się wczytać historii rozmowy',
    'Message cache cleared':
      'Pamięć wiadomości wyczyszczona',
    'Failed to clear cache':
      'Nie udało się wyczyścić pamięci',
    'Collecting conversation messages...':
      'Zbieram wiadomości...',
    'Failed to export conversation':
      'Nie udało się wyeksportować rozmowy',
    'Analyzing conversation...':
      'Analizuję rozmowę...',
    'No messages found to analyze':
      'Brak wiadomości do analizy',
    'AI response generated successfully!':
      'Odpowiedź gotowa',
    'Failed to generate AI response':
      'Nie udało się wygenerować odpowiedzi',
    'The extension background worker did not respond. Try reloading the page.':
      'Rozszerzenie nie odpowiada. Odśwież stronę.',
    'Response copied to clipboard!':
      'Skopiowano',
    'Response inserted into chat input':
      'Wstawiono w pole wiadomości',
    'Could not find message input field':
      'Nie znaleziono pola wiadomości',
    'Your API key':
      'Twój klucz API',
    'Model name':
      'Nazwa modelu',
    'This provider works without a key.':
      'Ten dostawca działa bez klucza.',
    'Point this at any endpoint that serves /chat/completions.':
      'Dowolny adres obsługujący /chat/completions.',
    'Enter a base URL first':
      'Najpierw podaj adres API',
    'Loading models...':
      'Pobieram modele...',
    'The provider listed no models':
      'Dostawca nie zwrócił żadnych modeli',
    'Settings saved successfully!':
      'Ustawienia zapisane',
    'no response':
      'brak odpowiedzi',
    'Test failed: no response':
      'Test nieudany: brak odpowiedzi',
    'Loading... {n} messages found':
      'Wczytuję... wiadomości: {n}',
    'Loaded {n} messages from conversation':
      'Wczytane wiadomości: {n}',
    'Loaded {n} messages. Cache updated with full conversation history.':
      'Wczytano całą historię. Wiadomości w pamięci: {n}',
    'Conversation exported successfully! ({n} messages)':
      'Rozmowa wyeksportowana (wiadomości: {n})',
    '{message}. Opening settings...':
      '{message}. Otwieram ustawienia...',
    '{provider} needs a base URL. Opening settings...':
      '{provider} wymaga adresu API. Otwieram ustawienia...',
    'Chrome is blocking {host}. Open the extension popup and grant access to it.':
      'Chrome blokuje {host}. Kliknij ikonę rozszerzenia i przyznaj dostęp.',
    'Chrome is blocking {host}. Open the extension popup to grant access.':
      'Chrome blokuje {host}. Kliknij ikonę rozszerzenia i przyznaj dostęp.',
    'Generating with {provider}...':
      'Generuję ({provider})...',
    'Testing {provider}...':
      'Sprawdzam: {provider}...',
    '{provider} responded - connection works':
      '{provider} odpowiada, połączenie działa',
    'Could not load models: {error}':
      'Nie udało się pobrać modeli: {error}',
    'Loaded {n} models - click the model box to pick one':
      'Pobrane modele: {n}. Kliknij pole „Model”, aby wybrać.',
    'Saved. Open the extension popup to let Chrome reach {host}.':
      'Zapisano. Kliknij ikonę rozszerzenia, aby przyznać dostęp do {host}.',
    'Leave blank for {url}':
      'Puste pole = {url}',
    'AI Assistant':
      'Asystent AI',
    'AI Assistant ({n} cached messages)':
      'Asystent AI (w pamięci: {n})',
    ' ({n} cached)':
      ' (w pamięci: {n})',
    'Create a key at {link}':
      'Klucz utworzysz tutaj: {link}',
    ', it starts with "{prefix}".':
      ', zaczyna się od „{prefix}”.',
    'Keys are stored in your browser profile and are only ever sent to the provider you pick.':
      'Klucze są zapisane w profilu przeglądarki i trafiają tylko do wybranego dostawcy.',
    'Custom (OpenAI-compatible)':
      'Własny (zgodny z OpenAI)',
    'Ollama (local)':
      'Ollama (lokalnie)',
    'Not required for a local Ollama':
      'Lokalna Ollama nie wymaga klucza',
    'API key, if your endpoint needs one':
      'Klucz API, jeśli jest wymagany',
    'Your Mistral API key':
      'Twój klucz API Mistral',
    'Start Ollama with OLLAMA_ORIGINS=* so the extension is allowed to reach it.':
      'Uruchom Ollamę z OLLAMA_ORIGINS=*, żeby rozszerzenie miało do niej dostęp.',
    'Any endpoint exposing /chat/completions - LM Studio, vLLM, Together, Fireworks, an Azure OpenAI gateway, or your own proxy.':
      'Dowolny adres z /chat/completions: LM Studio, vLLM, Together, Fireworks, bramka Azure OpenAI albo własne proxy.',
    '{provider} needs an API key':
      '{provider}: brak klucza API',
    'That does not look like a {provider} key - it should start with "{prefix}"':
      'To nie wygląda na klucz {provider}, powinien zaczynać się od „{prefix}”',
    'The model returned an empty response':
      'Model zwrócił pustą odpowiedź',
    'The request was rejected. Check the model name in settings.':
      'Żądanie odrzucone. Sprawdź nazwę modelu w ustawieniach.',
    'Endpoint or model not found. Check the model name and base URL in settings.':
      'Nie znaleziono modelu lub adresu. Sprawdź ustawienia.',
    'The conversation is too long for this model. Export fewer messages.':
      'Rozmowa jest za długa dla tego modelu.',
    'Rate limit or quota exceeded. Wait a moment and try again.':
      'Przekroczony limit. Poczekaj chwilę i spróbuj ponownie.',
    'The reply was cut off before any text came back. Try a shorter conversation or shorter instructions.':
      'Odpowiedź ucięta, zanim przyszedł tekst. Skróć rozmowę lub instrukcje.',
    '{provider} rejected the API key. Check it in settings.':
      '{provider}: klucz API odrzucony. Sprawdź go w ustawieniach.',
    '{provider} denied access. Check the key\'s permissions or billing.':
      '{provider}: brak dostępu. Sprawdź uprawnienia klucza lub płatności.',
    '{provider} is having trouble right now (HTTP {status}).':
      '{provider} ma chwilowe problemy (HTTP {status}).',
    '{provider} returned HTTP {status}.':
      '{provider}: błąd HTTP {status}.',
    'Request failed':
      'Żądanie nieudane',
    'This provider cannot list its models':
      'Ten dostawca nie udostępnia listy modeli',
    'Could not list models':
      'Nie udało się pobrać listy modeli',
    'the provider':
      'dostawcy',
    'The provider returned a response that was not JSON':
      'Dostawca zwrócił odpowiedź, która nie jest JSON-em',
    'Could not reach {host}. Check your connection and the base URL in settings.':
      'Brak połączenia z {host}. Sprawdź sieć i adres API w ustawieniach.',
    'You are a helpful AI assistant that generates appropriate responses for WhatsApp conversations. Keep responses natural, conversational, and contextually relevant.':
      'Proponujesz odpowiedzi w rozmowach na WhatsAppie. Pisz po polsku, naturalnie, swobodnie i na temat.',
    'WhatsApp Web Active':
      'WhatsApp Web aktywny',
    'Extension is active on WhatsApp Web':
      'Rozszerzenie działa na WhatsApp Web',
    'Refreshing WhatsApp Web...':
      'Odświeżam WhatsApp Web...',
    'Opening WhatsApp Web...':
      'Otwieram WhatsApp Web...',
    'Please refresh WhatsApp Web first':
      'Najpierw odśwież WhatsApp Web',
    'Opening settings...':
      'Otwieram ustawienia...',
    'Please open WhatsApp Web first':
      'Najpierw otwórz WhatsApp Web',
    'default model':
      'model domyślny',
    'Base URL is not a valid URL - fix it in settings.':
      'Nieprawidłowy adres API, popraw go w ustawieniach.',
    'Access granted':
      'Dostęp przyznany',
    'Access denied - the provider cannot be reached':
      'Odmowa, brak połączenia z dostawcą',
    'Chrome needs your permission before the extension can reach {host}.':
      'Rozszerzenie potrzebuje Twojej zgody na dostęp do {host}.',
    'Provider':
      'Dostawca',
    'WhatsApp AI Assistant':
      'Asystent AI WhatsApp',
    'Export & Generate AI Responses':
      'Eksport i propozycje odpowiedzi',
    'Export full conversations':
      'Eksport całych rozmów',
    'Generate AI responses with any provider':
      'Odpowiedzi od wybranego dostawcy AI',
    'Auto-insert responses':
      'Wstawianie odpowiedzi do czatu',
    'Copy to clipboard':
      'Kopiowanie do schowka',
    'Grant access':
      'Przyznaj dostęp',
    'Open WhatsApp Web':
      'Otwórz WhatsApp Web',
    'Configure Settings':
      'Ustawienia',
    'View Help':
      'Pomoc'
  };

  const DICTIONARIES = { en: {}, pl: PL };
  let language = 'en';

  /** The language to use until the user picks one. */
  function detect() {
    const browser = typeof navigator !== 'undefined' ? String(navigator.language || '') : '';
    return browser.startsWith('pl') ? 'pl' : 'en';
  }

  function setLanguage(next) {
    language = DICTIONARIES[next] ? next : 'en';
  }

  function getLanguage() {
    return language;
  }

  function t(text, params = {}) {
    const translated = DICTIONARIES[language][text] || text;
    return translated.replace(/\{(\w+)\}/g, (match, name) => (name in params ? params[name] : match));
  }

  return { detect, setLanguage, getLanguage, t };
});
