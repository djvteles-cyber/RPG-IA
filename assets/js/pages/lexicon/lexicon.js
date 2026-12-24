/* Original script id: MYTHOS_LEXICON_500K */
(() => {
  "use strict";
  const DB_NAME = "mythos-vocabulary-500k";
  const DB_VERSION = 2;
  const EXTRA_LIMIT = 2000000;
  const CAPACITY = 2000000;
  const VOLUME_CAPACITY = 1000000;
  let currentVolume = 1;
  let currentPage = 0;
  const PAGE_SIZE = 45;
  const BASE_URL = "https://raw.githubusercontent.com/fserb/pt-br/master/icf";
  const DICTIONARY_URL = "https://api.dicionario-aberto.net/word/";
  const WIKI_URL = "https://pt.wiktionary.org/w/api.php";
  const ignored = new Set(("para com por uma uns umas dos das nos nas que quem qual quais como quando onde porque pois mas mais menos muito muita muitos muitas também tambem então entao isso isto esse essa este esta aquele aquela aqui ali lá la sim não nao você voces vocês eu ele ela eles elas meu minha meus minhas seu sua seus suas nosso nossa seus suas ao aos de da do em no na pelo pela pelos pelas ser ter estar fazer dizer ir vir ver dar falar quero queria posso pode podem vai vou numa num nas nos ao aos um uma os as o a e ou não nao sim seu isso aquilo com sobre entre após antes desde pelo para").split(" "));
  let dbPromise = null;
  let basePromise = null;
  let baseSet = null;
  let active = false;
  const pending = new Set();
  const queue = [];
  let processing = false;
  let db = null;

  function fold(value) {
    return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  }
  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) return reject(new Error("Este navegador não oferece armazenamento IndexedDB."));
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const d = request.result;
        const store = d.objectStoreNames.contains("words")
          ? request.transaction.objectStore("words")
          : d.createObjectStore("words", { keyPath: "word" });
        if (!store.indexNames.contains("lastSeen")) store.createIndex("lastSeen", "lastSeen", { unique: false });
        if (!store.indexNames.contains("status")) store.createIndex("status", "status", { unique: false });
        if (!store.indexNames.contains("volumeLastSeen")) store.createIndex("volumeLastSeen", ["volume", "lastSeen"], { unique: false });
        const cursorRequest = store.openCursor();
        cursorRequest.onsuccess = () => {
          const cursor = cursorRequest.result;
          if (!cursor) return;
          const entry = cursor.value;
          if (!entry.volume) { entry.volume = 1; cursor.update(entry); }
          cursor.continue();
        };
        if (!d.objectStoreNames.contains("meta")) d.createObjectStore("meta", { keyPath: "key" });
      };
      request.onsuccess = () => { db = request.result; resolve(db); };
      request.onerror = () => reject(request.error || new Error("Falha ao abrir o dicionário local."));
    });
    return dbPromise;
  }
  function requestStore(name, mode, method, value) {
    return openDB().then(d => new Promise((resolve, reject) => {
      const tx = d.transaction(name, mode);
      const store = tx.objectStore(name);
      const request = method === "get" ? store.get(value)
        : method === "put" ? store.put(value)
        : method === "count" ? store.count()
        : store.getAll(value, 60);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("Falha no armazenamento."));
      tx.onabort = () => reject(tx.error || new Error("Transação cancelada."));
    }));
  }
  const getWord = word => requestStore("words", "readonly", "get", word);
  const putWord = entry => requestStore("words", "readwrite", "put", entry);
  const getMeta = key => requestStore("meta", "readonly", "get", key).then(x => x?.value);
  const putMeta = (key, value) => requestStore("meta", "readwrite", "put", { key, value });
  const countWords = () => requestStore("words", "readonly", "count");
  const countByStatus = status => openDB().then(d => new Promise((resolve, reject) => {
    const request = d.transaction("words", "readonly").objectStore("words").index("status").count(status);
    request.onsuccess = () => resolve(request.result || 0);
    request.onerror = () => reject(request.error);
  }));
  function getRecent(limit = PAGE_SIZE, volume = currentVolume, page = currentPage) {
    return openDB().then(d => new Promise((resolve, reject) => {
      const tx = d.transaction("words", "readonly");
      const index = tx.objectStore("words").index("volumeLastSeen");
      const range = IDBKeyRange.bound([volume, 0], [volume, Number.MAX_SAFE_INTEGER]);
      const items = [];
      let skipped = 0;
      const offset = Math.max(0, page) * limit;
      const req = index.openCursor(range, "prev");
      req.onsuccess = () => {
        const cursor = req.result;
        if (!cursor) return resolve(items);
        if (skipped < offset) { skipped++; cursor.continue(); return; }
        if (items.length < limit) { items.push(cursor.value); cursor.continue(); }
        else resolve(items);
      };
      req.onerror = () => reject(req.error);
    }));
  }
  function countVolume(volume) {
    return openDB().then(d => new Promise((resolve, reject) => {
      const range = IDBKeyRange.bound([volume, 0], [volume, Number.MAX_SAFE_INTEGER]);
      const request = d.transaction("words", "readonly").objectStore("words").index("volumeLastSeen").count(range);
      request.onsuccess = () => resolve(request.result || 0);
      request.onerror = () => reject(request.error);
    }));
  }
  async function ensureBase() {
    if (baseSet) return baseSet;
    if (basePromise) return basePromise;
    basePromise = (async () => {
      const cached = await getMeta("base-icf-text").catch(() => null);
      let raw = cached;
      if (!raw) {
        const response = await fetch(BASE_URL, { cache: "force-cache" });
        if (!response.ok) throw new Error("A lista-base respondeu HTTP " + response.status);
        raw = await response.text();
        await putMeta("base-icf-text", raw);
      }
      const set = new Set();
      for (const line of raw.split(/\r?\n/)) {
        const comma = line.indexOf(",");
        const word = (comma < 0 ? line : line.slice(0, comma)).trim();
        if (word) set.add(fold(word));
      }
      baseSet = set;
      updateStatus("Catálogo-base carregado: " + set.size.toLocaleString("pt-BR") + " palavras.");
      return set;
    })().catch(error => {
      baseSet = new Set();
      updateStatus("Não foi possível baixar a lista-base agora. O registro automático continuará funcionando com os termos encontrados.");
      return baseSet;
    });
    return basePromise;
  }
  function updateStatus(message) {
    const el = document.getElementById("lexiconStatus");
    if (el) el.textContent = message;
  }
  async function lookupMeaning(word) {
    try {
      const response = await fetch(DICTIONARY_URL + encodeURIComponent(word));
      if (response.ok) {
        const data = await response.json();
        if (data && data.xml) {
          const xml = new DOMParser().parseFromString(data.xml, "application/xml");
          const definitions = Array.from(xml.getElementsByTagName("def"))
            .map(node => node.textContent.replace(/\s+/g, " ").trim())
            .filter(Boolean).slice(0, 4);
          const grammar = Array.from(xml.getElementsByTagName("gramGrp"))
            .map(node => node.textContent.replace(/\s+/g, " ").trim()).filter(Boolean)[0] || "";
          if (definitions.length) return { definition: definitions.join(" / "), grammar, source: "Dicionário Aberto", status: "found" };
        }
      }
    } catch (_) {}
    try {
      const url = WIKI_URL + "?action=query&prop=extracts&explaintext=1&exsectionformat=plain&format=json&origin=*&titles=" + encodeURIComponent(word);
      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
        const page = Object.values(data?.query?.pages || {})[0];
        const extract = String(page?.extract || "").replace(/\r/g, "").trim();
        if (extract && !page.missing) {
          const parts = extract.split(/\n(?==)/);
          const snippet = (parts[0] || extract).replace(/\n+/g, " ").replace(/\s+/g, " ").slice(0, 650).trim();
          if (snippet) return { definition: snippet, grammar: "", source: "Wikcionário", status: "found" };
        }
      }
    } catch (_) {}
    return {
      definition: "Não encontrei um verbete nos dicionários consultados. Pode ser gíria, nome próprio, termo regional ou palavra de fantasia.",
      grammar: "",
      source: "Consulta pública sem resultado",
      status: "not-found"
    };
  }
  async function registerWord(display, forceRetry = false) {
    const word = fold(display);
    if (!/^[\p{L}][\p{L}'’-]{2,}$/u.test(word)) return;
    if (pending.has(word)) return;
    pending.add(word);
    try {
      const existing = await getWord(word);
      if (existing && !forceRetry) {
        existing.seenCount = (existing.seenCount || 1) + 1;
        existing.lastSeen = Date.now();
        await putWord(existing);
        return;
      }
      if (existing && forceRetry && existing.status === "found") return;
      const savedCount = await countWords();
      if (!existing && savedCount >= CAPACITY) {
        updateStatus("Limite de 2.000.000 de verbetes alcançado. A biblioteca está cheia.");
        return;
      }
      const entry = existing || {
        word,
        volume: Math.min(2, Math.floor(savedCount / VOLUME_CAPACITY) + 1),
        display: String(display).trim(),
        definition: "A IA está escrevendo este verbete...",
        grammar: "",
        example: "",
        source: "Lexicógrafo ALTERION",
        status: "pending",
        firstSeen: Date.now(),
        seenCount: 0
      };
      entry.display = entry.display || String(display).trim();
      entry.volume = Number(entry.volume || Math.min(2, Math.floor(savedCount / VOLUME_CAPACITY) + 1));
      entry.seenCount = (entry.seenCount || 0) + 1;
      entry.lastSeen = Date.now();
      entry.status = "pending";
      await putWord(entry);
      queue.push({ word, display: entry.display });
      updatePanel().catch(() => {});
      processQueue();
    } catch (error) {
      updateStatus("Não foi possível registrar '" + display + "': " + String(error.message || error));
    } finally {
      pending.delete(word);
    }
  }
  async function processQueue() {
    if (processing) return;
    processing = true;
    try {
      while (queue.length) {
        const batch = queue.splice(0, 3);
        await Promise.all(batch.map(async item => {
          try {
            const current = await getWord(item.word);
            if (!current || current.status === "found") return;
            const meaning = await lookupMeaning(item.word);
            current.definition = meaning.definition;
            current.grammar = meaning.grammar;
            current.example = meaning.example || current.example || "";
            current.source = meaning.source;
            current.status = meaning.status;
            current.lastSeen = Date.now();
            await putWord(current);
          } catch (error) {
            const current = await getWord(item.word).catch(() => null);
            if (current) {
              current.definition = "A consulta falhou. Você pode tentar novamente na busca do Vocabulário.";
              current.source = "Falha de conexão";
              current.status = "error";
              await putWord(current).catch(() => {});
            }
          }
        }));
        await updatePanel();
      }
    } finally {
      processing = false;
    }
  }
  function extractTerms(text) {
    const words = String(text || "").match(/[\p{L}][\p{L}'’-]{2,}/gu) || [];
    const unique = new Map();
    for (const display of words) {
      const word = fold(display);
      if (word.length < 4 || ignored.has(word) || unique.has(word)) continue;
      unique.set(word, display);
    }
    return Array.from(unique.values());
  }
  async function learnFromAction(text) {
    const terms = extractTerms(text);
    if (!terms.length) return;
    for (const term of terms) await registerWord(term);
  }
  async function updatePanel() {
    const button = document.getElementById("lexiconStats");
    if (!button) return;
    try {
      const [count, defined] = await Promise.all([countWords(), countByStatus("found")]);
      const remaining = Math.max(0, CAPACITY - Number(count || 0));
      button.innerHTML =
        '<div class="lexicon-summary">' +
          '<div class="lexicon-number"><span class="tiny muted">Verbetes registrados</span><b>' + Number(count || 0).toLocaleString("pt-BR") + ' / 2.000.000</b></div>' +
          '<div class="lexicon-number"><span class="tiny muted">Definições concluídas</span><b>' + Number(defined || 0).toLocaleString("pt-BR") + '</b></div>' +
          '<div class="lexicon-number"><span class="tiny muted">Espaços disponíveis</span><b>' + remaining.toLocaleString("pt-BR") + '</b></div>' +
        '</div>';
      const volumeCount = await countVolume(currentVolume);
      const totalPages = Math.max(1, Math.ceil(volumeCount / PAGE_SIZE));
      currentPage = Math.min(currentPage, totalPages - 1);
      const recent = await getRecent(PAGE_SIZE, currentVolume, currentPage);
      const pageLabel = document.getElementById("lexiconPageLabel");
      const previous = document.getElementById("lexiconPrev");
      const next = document.getElementById("lexiconNext");
      if (pageLabel) pageLabel.textContent = "Página " + (currentPage + 1).toLocaleString("pt-BR") + " de " + totalPages.toLocaleString("pt-BR") + " · " + volumeCount.toLocaleString("pt-BR") + " palavras neste volume";
      if (previous) previous.disabled = currentPage <= 0;
      if (next) next.disabled = currentPage >= totalPages - 1;
      window.MYTHOS_LEXICON_CONTEXT = recent.filter(entry => entry.status === "found").slice(0, 6)
        .map(entry => "Vocabulário aprendido: " + entry.word + " — " + entry.definition.slice(0, 220));
      const list = document.getElementById("lexiconList");
      if (list) list.innerHTML = recent.length ? recent.map(entry =>
        '<article class="lexicon-entry"><div class="row"><b>' + esc(entry.display || entry.word) + '</b><span class="tag">' +
        (entry.status === "found" ? "Significado encontrado" : entry.status === "pending" ? "Consultando" : entry.status === "error" ? "Falha na consulta" : "Sem verbete") +
        '</span></div><p>' + esc(entry.definition || "Aguardando consulta...") + '</p>' +
        (entry.example ? '<p><i>Exemplo: ' + esc(entry.example) + '</i></p>' : '') +
        '<span class="tiny muted">' + esc(entry.grammar ? entry.grammar + " · " : "") + esc(entry.source || "") + ' · Visto ' + Number(entry.seenCount || 1) + ' vez(es)</span></article>'
      ).join("") : '<p class="muted">As palavras novas aparecerão aqui automaticamente quando você escrever comandos.</p>';
      updateStatus("Volume " + currentVolume + " aberto. Meta de 500.000 verbetes com definições originais; capacidade total de 2.000.000. Salvamento local neste navegador.");
    } catch (error) {
      updateStatus("Erro ao abrir o Vocabulário: " + String(error.message || error));
    }
  }
  async function searchWord() {
    const input = document.getElementById("lexiconQuery");
    const word = String(input?.value || "").trim();
    if (!word) return;
    await registerWord(word, true);
    currentPage = 0;
    updatePanel();
  }
  const nav = document.querySelector(".nav");
  const journal = document.getElementById("tab-journal");
  if (!nav || !journal) return;
  const navButton = document.createElement("button");
  navButton.dataset.tab = "lexicon";
  navButton.textContent = "📚 Vocabulário";
  nav.appendChild(navButton);
  const section = document.createElement("section");
  section.className = "tabs";
  section.id = "tab-lexicon";
  section.innerHTML =
    '<div class="panel"><div class="eyebrow">Memória de palavras · PT-BR</div><h2>Biblioteca de conhecimento · 2 milhões de verbetes</h2>' +
    '<p class="muted">Cada palavra nova dos seus comandos é registrada automaticamente. O Lexicógrafo ALTERION escreve a definição e um exemplo; a biblioteca comporta até 2 milhões de verbetes em dois volumes.</p>' +
    '<div id="lexiconStats"></div><div class="row" style="gap:8px;margin:10px 0"><button id="lexiconVolume1" class="primary">Volume I · 1 milhão</button><button id="lexiconVolume2">Volume II · 1 milhão</button></div><div class="lexicon-search"><input id="lexiconQuery" aria-label="Pesquisar palavra no vocabulário" maxlength="60" placeholder="Consultar uma palavra..."><button id="lexiconSearch" class="primary">Descobrir significado</button></div>' +
    '<div id="lexiconStatus" class="lexicon-status">Novos verbetes serão escritos automaticamente quando você enviar comandos ou consultar palavras.</div></div>' +
    '<div class="panel"><div class="row"><h3>Palavras registradas</h3><span class="tiny muted">Mais recentes primeiro</span></div><div class="tiny muted" id="lexiconVolumeLabel">Volume I · posições 1 a 1.000.000</div><div class="row" style="gap:8px;margin:8px 0"><button id="lexiconPrev" disabled>Anterior</button><span id="lexiconPageLabel" class="tiny muted">Página 1</span><button id="lexiconNext" disabled>Próxima</button></div><div id="lexiconList" class="lexicon-list"></div></div>' +
    '<div class="panel"><p class="tiny muted">Objetivo editorial: construir 500.000 verbetes originais, com significado, classe gramatical e exemplo. A capacidade máxima é de 2.000.000 de registros, divididos em dois volumes de 1.000.000. Os dados ficam salvos no IndexedDB deste navegador.</p></div>';
  journal.parentNode.insertBefore(section, journal.nextSibling);
  navButton.addEventListener("click", () => {
    document.querySelectorAll(".tabs").forEach(x => x.classList.remove("active"));
    document.querySelectorAll("[data-tab]").forEach(x => x.classList.remove("active"));
    section.classList.add("active");
    navButton.classList.add("active");
    updatePanel();
  });
  document.getElementById("lexiconSearch").addEventListener("click", searchWord);
  document.getElementById("lexiconPrev")?.addEventListener("click", () => { currentPage = Math.max(0, currentPage - 1); updatePanel(); });
  document.getElementById("lexiconNext")?.addEventListener("click", () => { currentPage++; updatePanel(); });
  document.getElementById("lexiconQuery").addEventListener("keydown", event => {
    if (event.key === "Enter") searchWord();
  });
  const originalAction = action;
  action = async function(text) {
    learnFromAction(text).catch(error => updateStatus("Aprendizado automático: " + String(error.message || error)));
    return originalAction(text);
  };
  document.getElementById("lexiconVolume1")?.addEventListener("click", () => { currentVolume = 1; currentPage = 0; document.getElementById("lexiconVolume1").classList.add("primary"); document.getElementById("lexiconVolume2").classList.remove("primary"); const label=document.getElementById("lexiconVolumeLabel"); if(label) label.textContent="Volume I · posições 1 a 1.000.000"; updatePanel(); });
  document.getElementById("lexiconVolume2")?.addEventListener("click", () => { currentVolume = 2; currentPage = 0; document.getElementById("lexiconVolume2").classList.add("primary"); document.getElementById("lexiconVolume1").classList.remove("primary"); const label=document.getElementById("lexiconVolumeLabel"); if(label) label.textContent="Volume II · posições 1.000.001 a 2.000.000"; updatePanel(); });
  window.MYTHOS_LEXICON = {
    capacity: CAPACITY,
    volumeCapacity: VOLUME_CAPACITY,
    volumes: 2,
    expansionSlots: EXTRA_LIMIT,
    search: word => registerWord(word, true),
    refresh: updatePanel
  };
  openDB().then(updatePanel).catch(error => updateStatus(String(error.message || error)));
})();
