const modeSelect = document.getElementById("modeSelect");
const modeBadge = document.getElementById("modeBadge");
const previewSize = document.getElementById("previewSize");
const codeEditor = document.getElementById("codeEditor");
const snippetBar = document.getElementById("snippetBar");
const preview = document.getElementById("preview");
const errorList = document.getElementById("errorList");
const runBtn = document.getElementById("runBtn");
const formatBtn = document.getElementById("formatBtn");
const downloadBtn = document.getElementById("downloadBtn");
const exportZipBtn = document.getElementById("exportZipBtn");
const importFilesBtn = document.getElementById("importFilesBtn");
const sharePreviewBtn = document.getElementById("sharePreviewBtn");
const importFilesInput = document.getElementById("importFilesInput");
const developPlusBtn = document.getElementById("developPlusBtn");
const autoRunToggle = document.getElementById("autoRunToggle");
const insertModeBtn = document.getElementById("insertModeBtn");
const insertSampleBtn = document.getElementById("insertSampleBtn");
const toggleDocsBtn = document.getElementById("toggleDocsBtn");
const clearErrorsBtn = document.getElementById("clearErrorsBtn");
const editorStats = document.getElementById("editorStats");
const aiChat = document.getElementById("aiChat");
const aiModeBadge = document.getElementById("aiModeBadge");
const aiProvider = document.getElementById("aiProvider");
const aiModel = document.getElementById("aiModel");
const aiKey = document.getElementById("aiKey");
const realAiToggle = document.getElementById("realAiToggle");
const testAiBtn = document.getElementById("testAiBtn");
const aiInput = document.getElementById("aiInput");
const askAiBtn = document.getElementById("askAiBtn");
const generateAiBtn = document.getElementById("generateAiBtn");
const debugAiBtn = document.getElementById("debugAiBtn");
const docsPanel = document.querySelector(".docs-panel");
const extensionList = document.querySelector(".extensions");
const builderTarget = document.getElementById("builderTarget");
const projectUpload = document.getElementById("projectUpload");
const analyzeUploadBtn = document.getElementById("analyzeUploadBtn");
const uploadStatus = document.getElementById("uploadStatus");
const backgroundCodeToggle = document.getElementById("backgroundCodeToggle");
const snapGridToggle = document.getElementById("snapGridToggle");
const showGridToggle = document.getElementById("showGridToggle");
const visualText = document.getElementById("visualText");
const visualLink = document.getElementById("visualLink");
const visualColor = document.getElementById("visualColor");
const visualFont = document.getElementById("visualFont");
const addTextBtn = document.getElementById("addTextBtn");
const addBoxBtn = document.getElementById("addBoxBtn");
const addImageBtn = document.getElementById("addImageBtn");
const addMediaBtn = document.getElementById("addMediaBtn");
const undoBtn = document.getElementById("undoBtn");
const redoBtn = document.getElementById("redoBtn");
const templateLandingBtn = document.getElementById("templateLandingBtn");
const templateDashboardBtn = document.getElementById("templateDashboardBtn");
const templateEcommerceBtn = document.getElementById("templateEcommerceBtn");
const templateSaasBtn = document.getElementById("templateSaasBtn");
const alignLeftBtn = document.getElementById("alignLeftBtn");
const alignCenterBtn = document.getElementById("alignCenterBtn");
const alignRightBtn = document.getElementById("alignRightBtn");
const alignTopBtn = document.getElementById("alignTopBtn");
const alignMiddleBtn = document.getElementById("alignMiddleBtn");
const alignBottomBtn = document.getElementById("alignBottomBtn");
const bringFrontBtn = document.getElementById("bringFrontBtn");
const sendBackBtn = document.getElementById("sendBackBtn");
const duplicateNodeBtn = document.getElementById("duplicateNodeBtn");
const deleteNodeBtn = document.getElementById("deleteNodeBtn");
const exportPageHtmlBtn = document.getElementById("exportPageHtmlBtn");
const newPageName = document.getElementById("newPageName");
const createPageBtn = document.getElementById("createPageBtn");
const pageSelect = document.getElementById("pageSelect");
const apiMethod = document.getElementById("apiMethod");
const apiRoute = document.getElementById("apiRoute");
const apiPayload = document.getElementById("apiPayload");
const apiKeyInput = document.getElementById("apiKeyInput");
const addApiBtn = document.getElementById("addApiBtn");
const trainInstruction = document.getElementById("trainInstruction");
const trainOutput = document.getElementById("trainOutput");
const addTrainPairBtn = document.getElementById("addTrainPairBtn");
const exportTrainBtn = document.getElementById("exportTrainBtn");
const trainCount = document.getElementById("trainCount");
const toolSearch = document.getElementById("toolSearch");
const toolLibrary = document.getElementById("toolLibrary");
const assetCategory = document.getElementById("assetCategory");
const assetSource = document.getElementById("assetSource");
const assetSourceInfo = document.getElementById("assetSourceInfo");
const assetSearch = document.getElementById("assetSearch");
const loadIconsPackBtn = document.getElementById("loadIconsPackBtn");
const loadTemplatePackBtn = document.getElementById("loadTemplatePackBtn");
const loadIllustrationPackBtn = document.getElementById("loadIllustrationPackBtn");
const loadAllPacksBtn = document.getElementById("loadAllPacksBtn");
const internetAssetUrl = document.getElementById("internetAssetUrl");
const addInternetAssetBtn = document.getElementById("addInternetAssetBtn");
const customAssetPrompt = document.getElementById("customAssetPrompt");
const generateCustomAssetBtn = document.getElementById("generateCustomAssetBtn");
const randomThemeBtn = document.getElementById("randomThemeBtn");
const addPalettePageBtn = document.getElementById("addPalettePageBtn");
const colorfulPresets = document.getElementById("colorfulPresets");
const assetGallery = document.getElementById("assetGallery");
const favoritesOnlyToggle = document.getElementById("favoritesOnlyToggle");
const addAssetPackBtn = document.getElementById("addAssetPackBtn");
const assetPrevBtn = document.getElementById("assetPrevBtn");
const assetNextBtn = document.getElementById("assetNextBtn");
const assetPageInfo = document.getElementById("assetPageInfo");
const assetResultInfo = document.getElementById("assetResultInfo");
const exportSnapshotBtn = document.getElementById("exportSnapshotBtn");
const importSnapshotBtn = document.getElementById("importSnapshotBtn");
const importSnapshotInput = document.getElementById("importSnapshotInput");
const orchestratorGoal = document.getElementById("orchestratorGoal");
const orchestratorAgents = document.getElementById("orchestratorAgents");
const orchestratorIterations = document.getElementById("orchestratorIterations");
const orchestratorLoopToggle = document.getElementById("orchestratorLoopToggle");
const orchestratorAutoTestToggle = document.getElementById("orchestratorAutoTestToggle");
const orchestratorSwarmToggle = document.getElementById("orchestratorSwarmToggle");
const cloudGpuToggle = document.getElementById("cloudGpuToggle");
const cloudGpuEndpoint = document.getElementById("cloudGpuEndpoint");
const cloudGpuToken = document.getElementById("cloudGpuToken");
const startOrchestratorBtn = document.getElementById("startOrchestratorBtn");
const stopOrchestratorBtn = document.getElementById("stopOrchestratorBtn");
const liveChangeInput = document.getElementById("liveChangeInput");
const submitLiveChangeBtn = document.getElementById("submitLiveChangeBtn");
const orchestratorStatus = document.getElementById("orchestratorStatus");
const orchestratorLog = document.getElementById("orchestratorLog");

const CM = 37.8;
let lastNode = null;
let variables = {};
let autoFlowY = 1.8;
const STORE_KEY = "promptlang-studio-v2";
let developMode = false;
let placeCursor = { x: 2, y: 2 };
let selectedNode = null;
let currentDrag = null;
let dragOffset = { x: 0, y: 0 };
let pages = ["home"];
let currentPage = "home";
let trainingPairs = [];
let snapToGrid = true;
let historyStack = [];
let historyIndex = -1;
let assetsCatalog = [];
let palettePresets = [];
let assetPage = 1;
const ASSET_PAGE_SIZE = 32;
let favoriteAssets = new Set();
let loadedRealPacks = {
  icon: false,
  template: false,
  illustration: false
};
let customAssets = [];
let orchestratorRunning = false;
let orchestratorQueue = [];
let orchestratorTaskCounter = 1;
let aiSharedMemory = [];
const AI_MEMORY_LIMIT = 48;
const SWARM_PROVIDER_ORDER = ["openai", "xai", "gemini", "claude", "deepseek", "groq"];
let transpileCache = null;
let activeGameControllerCleanup = null;

const AI_DEFAULT_MODELS = {
  openai: "gpt-4.1-mini",
  gemini: "gemini-2.0-flash",
  groq: "llama-3.3-70b-versatile",
  xai: "grok-2-latest",
  claude: "claude-3-5-sonnet-latest",
  deepseek: "deepseek-chat"
};

const SAMPLES = {
  website: `/website
page color #1d3557
page background #f1faee
title "PromptLang Demo"
text "Hello builder" bold size 42 color #e63946 at 2cm 2cm
text "Write natural prompts to build UI" size 18 color #222 at 2cm 4cm
button "Launch" at 2cm 6cm
hero "PromptLang Studio" "One language, many outputs"
badge "v3" at 2cm 1.2cm
card "Fast Build" "Type like a prompt" at 10cm 4cm
input "Your email" at 2cm 7.2cm width 7cm
particles on
form login
chart bar 20,45,70`,
  frontend: `/frontend
page background #f8f9fa
text "Frontend App" bold size 34 color #0b132b at 2cm 2cm
button "Open Dashboard" at 2cm 5cm`,
  backend: `/backend
api GET /users returns [{"id":1,"name":"Ada"},{"id":2,"name":"Lin"}]
api POST /login returns {"token":"sample-token"}`,
  game2d: `/game2d
scene color #101820
player square color #00bcd4 at 50 120
enemy circle color #ef476f at 240 80
text "Score: 0" color #ffffff at 16 20`,
  game3d: `/game3d
scene color #111827
object cube color #22d3ee at 60 70 size 60
object sphere color #fb7185 at 180 130 size 44
text "3D preview mock" color #f8fafc at 12 18`,
  animation: `/animation
page background #faf3dd
text "Animate Me" bold size 40 color #333 at 3cm 3cm
animate pulse last duration 1.2s`
};

const HELP = {
  intro: "I can teach PromptLang, generate starter code, or suggest fixes for your errors.",
  rules: [
    "Start with a mode tag: /website, /frontend, /backend, /game2d, /game3d, /animation",
    "Website text: text \"Hello\" bold size 32 color red at 2cm 3cm",
    "Page styles: page color #111, page background #f1f5f9",
    "Buttons/images/forms/charts are available as addon commands",
    "Backend: api GET /route returns {...json...}",
    "2D/3D: player/enemy/object commands build simple scene previews",
    "Natural line: hello in bold size 30 color red at 2cm 3cm",
    "Advanced animation: animate shake|spin|float|neon last duration 1.2s",
    "Game FX: physics gravity 9.8, camera shake intensity 6, object move right speed 5"
  ]
};

function updateStats() {
  const text = codeEditor.value;
  const lines = text.length === 0 ? 0 : text.split("\n").length;
  const chars = text.length;
  editorStats.textContent = `${lines} lines | ${chars} chars`;
}

function maybeAutoRun() {
  if (autoRunToggle.checked) {
    runProgram();
  }
}

function saveDraft() {
  const payload = {
    code: codeEditor.value,
    mode: modeSelect.value,
    autoRun: autoRunToggle.checked,
    docsOpen: docsPanel.classList.contains("show"),
    previewSize: previewSize.value,
    aiProvider: aiProvider.value,
    aiModel: aiModel.value,
    realAiEnabled: realAiToggle.checked,
    aiKey: aiKey.value,
    developMode,
    builderTarget: builderTarget.value,
    backgroundCode: backgroundCodeToggle.checked,
    snapToGrid,
    showGrid: showGridToggle.checked,
    pageList: pages,
    currentPage,
    favoriteAssets: Array.from(favoriteAssets),
    favoritesOnly: Boolean(favoritesOnlyToggle?.checked),
    assetSource: assetSource?.value || "all",
    loadedRealPacks,
    customAssets,
    orchestratorGoal: orchestratorGoal?.value || "",
    orchestratorAgents: orchestratorAgents?.value || "8",
    orchestratorIterations: orchestratorIterations?.value || "2",
    orchestratorLoop: Boolean(orchestratorLoopToggle?.checked),
    orchestratorAutoTest: Boolean(orchestratorAutoTestToggle?.checked),
    orchestratorSwarm: Boolean(orchestratorSwarmToggle?.checked),
    aiSharedMemory,
    cloudGpuEnabled: Boolean(cloudGpuToggle?.checked),
    cloudGpuEndpoint: cloudGpuEndpoint?.value || "",
    cloudGpuToken: cloudGpuToken?.value || ""
  };
  localStorage.setItem(STORE_KEY, JSON.stringify(payload));
}

function updateAiBadge() {
  if (!realAiToggle.checked || aiProvider.value === "local") {
    aiModeBadge.textContent = "Local AI";
    return;
  }
  if (aiProvider.value === "swarm") {
    aiModeBadge.textContent = "Real AI: Swarm";
    return;
  }
  aiModeBadge.textContent = `Real AI: ${aiProvider.value}`;
}

function ensureModelDefault() {
  if (aiProvider.value === "local" || aiProvider.value === "swarm") {
    return;
  }
  if (!aiModel.value.trim() && AI_DEFAULT_MODELS[aiProvider.value]) {
    aiModel.value = AI_DEFAULT_MODELS[aiProvider.value];
  }
}

function loadDraft() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) {
      return false;
    }
    const saved = JSON.parse(raw);
    if (saved.mode) {
      modeSelect.value = saved.mode;
    }
    if (typeof saved.autoRun === "boolean") {
      autoRunToggle.checked = saved.autoRun;
    }
    if (saved.docsOpen) {
      docsPanel.classList.add("show");
      extensionList.classList.add("hide");
      toggleDocsBtn.textContent = "Hide Docs";
    }
    if (saved.previewSize && ["desktop", "tablet", "mobile"].includes(saved.previewSize)) {
      previewSize.value = saved.previewSize;
      applyPreviewSize();
    }
    if (saved.aiProvider) {
      aiProvider.value = saved.aiProvider;
    }
    if (typeof saved.aiModel === "string") {
      aiModel.value = saved.aiModel;
    }
    if (typeof saved.aiKey === "string") {
      aiKey.value = saved.aiKey;
    }
    if (typeof saved.realAiEnabled === "boolean") {
      realAiToggle.checked = saved.realAiEnabled;
    }
    if (saved.builderTarget) {
      builderTarget.value = saved.builderTarget;
    }
    if (typeof saved.backgroundCode === "boolean") {
      backgroundCodeToggle.checked = saved.backgroundCode;
    }
    if (typeof saved.snapToGrid === "boolean") {
      snapToGrid = saved.snapToGrid;
      snapGridToggle.checked = saved.snapToGrid;
    }
    if (typeof saved.showGrid === "boolean") {
      showGridToggle.checked = saved.showGrid;
      preview.classList.toggle("grid-enabled", saved.showGrid);
    }
    if (Array.isArray(saved.favoriteAssets)) {
      favoriteAssets = new Set(saved.favoriteAssets);
    }
    if (typeof saved.favoritesOnly === "boolean" && favoritesOnlyToggle) {
      favoritesOnlyToggle.checked = saved.favoritesOnly;
    }
    if (typeof saved.assetSource === "string" && assetSource) {
      assetSource.value = saved.assetSource;
    }
    if (saved.loadedRealPacks && typeof saved.loadedRealPacks === "object") {
      loadedRealPacks = {
        icon: Boolean(saved.loadedRealPacks.icon),
        template: Boolean(saved.loadedRealPacks.template),
        illustration: Boolean(saved.loadedRealPacks.illustration)
      };
    }
    if (Array.isArray(saved.customAssets)) {
      customAssets = saved.customAssets;
    }
    if (typeof saved.orchestratorGoal === "string" && orchestratorGoal) {
      orchestratorGoal.value = saved.orchestratorGoal;
    }
    if (typeof saved.orchestratorAgents === "string" && orchestratorAgents) {
      orchestratorAgents.value = saved.orchestratorAgents;
    }
    if (typeof saved.orchestratorIterations === "string" && orchestratorIterations) {
      orchestratorIterations.value = saved.orchestratorIterations;
    }
    if (typeof saved.orchestratorLoop === "boolean" && orchestratorLoopToggle) {
      orchestratorLoopToggle.checked = saved.orchestratorLoop;
    }
    if (typeof saved.orchestratorAutoTest === "boolean" && orchestratorAutoTestToggle) {
      orchestratorAutoTestToggle.checked = saved.orchestratorAutoTest;
    }
    if (typeof saved.orchestratorSwarm === "boolean" && orchestratorSwarmToggle) {
      orchestratorSwarmToggle.checked = saved.orchestratorSwarm;
    }
    if (Array.isArray(saved.aiSharedMemory)) {
      aiSharedMemory = saved.aiSharedMemory.slice(-AI_MEMORY_LIMIT);
    }
    if (typeof saved.cloudGpuEnabled === "boolean" && cloudGpuToggle) {
      cloudGpuToggle.checked = saved.cloudGpuEnabled;
    }
    if (typeof saved.cloudGpuEndpoint === "string" && cloudGpuEndpoint) {
      cloudGpuEndpoint.value = saved.cloudGpuEndpoint;
    }
    if (typeof saved.cloudGpuToken === "string" && cloudGpuToken) {
      cloudGpuToken.value = saved.cloudGpuToken;
    }
    if (Array.isArray(saved.pageList) && saved.pageList.length > 0) {
      pages = saved.pageList;
    }
    if (saved.currentPage && pages.includes(saved.currentPage)) {
      currentPage = saved.currentPage;
    }
    if (typeof saved.developMode === "boolean") {
      developMode = saved.developMode;
    }
    ensureModelDefault();
    updateAiBadge();
    if (typeof saved.code === "string") {
      codeEditor.value = saved.code;
    }
    return true;
  } catch (error) {
    return false;
  }
}

function applyVariables(input) {
  return input.replace(/\$([a-zA-Z_][a-zA-Z0-9_]*)/g, (_, key) => {
    return Object.prototype.hasOwnProperty.call(variables, key) ? variables[key] : `$${key}`;
  });
}

function sanitizeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function formatProgram(source) {
  return source
    .split("\n")
    .map((line) => line.trim())
    .filter((line, idx, arr) => !(line === "" && arr[idx - 1] === ""))
    .join("\n");
}

function downloadProgram() {
  const mode = detectMode(codeEditor.value.split("\n"));
  const fileName = `promptlang-${mode}.plang`;
  const blob = new Blob([codeEditor.value], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

function escapeForString(raw) {
  return String(raw).replaceAll("\\", "\\\\").replaceAll('"', '\\"');
}

function parsePromptToStructure(source) {
  const lines = source.split("\n").map((l) => l.trim()).filter(Boolean);
  const structure = {
    mode: detectMode(lines),
    title: "PromptLang App",
    texts: [],
    buttons: [],
    apis: [],
    rawLines: lines
  };

  lines.forEach((line) => {
    if (/^(title\s+|page\s+title\s+)/i.test(line)) {
      structure.title = line.replace(/^(title\s+|page\s+title\s+)/i, "").replace(/^"|"$/g, "").trim() || structure.title;
      return;
    }
    const t = line.match(/^text\s+"([^"]+)"/i);
    if (t) {
      structure.texts.push(t[1]);
      return;
    }
    const b = line.match(/^button\s+"([^"]+)"/i);
    if (b) {
      structure.buttons.push(b[1]);
      return;
    }
    const api = line.match(/^api\s+(GET|POST|PUT|DELETE)\s+(\S+)\s+returns\s+(.+)$/i);
    if (api) {
      structure.apis.push({ method: api[1].toUpperCase(), route: api[2], payload: api[3] });
    }
  });

  return structure;
}

function buildHtmlBundle(structure) {
  const mainText = structure.texts[0] || "Generated from PromptLang";
  const buttons = structure.buttons.length > 0
    ? structure.buttons.map((b) => `<button>${sanitizeHtml(b)}</button>`).join("\n      ")
    : "<button>Start</button>";
  const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${sanitizeHtml(structure.title)}</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <main class="app">
    <h1>${sanitizeHtml(structure.title)}</h1>
    <p>${sanitizeHtml(mainText)}</p>
    <section class="actions">
      ${buttons}
    </section>
  </main>
  <script src="app.js"></script>
</body>
</html>`;

  const css = `body { font-family: sans-serif; margin: 0; background: #f8fafc; color: #0f172a; }
.app { max-width: 900px; margin: 40px auto; padding: 24px; background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; }
button { margin-right: 8px; padding: 10px 14px; border-radius: 8px; border: 1px solid #cbd5e1; background: #0ea5e9; color: #fff; }
`;

  const js = `console.log("PromptLang generated app loaded");\n`;
  return { html, css, js };
}

function buildPromptRuntimeFiles(source) {
  const runtimeJs = `
function runPromptLang(source) {
  const app = document.getElementById("app");
  app.innerHTML = "";
  app.style.position = "relative";
  app.style.minHeight = "100vh";
  const lines = source.split(/\\n/).map((l) => l.trim()).filter(Boolean);
  lines.forEach((line) => {
    if (line.startsWith("#") || line.startsWith("/")) return;
    if (/^page\\s+color\\s+/i.test(line) || /^page\\s+colour\\s+/i.test(line)) {
      document.body.style.color = line.replace(/^page\\s+(color|colour)\\s+/i, "").trim();
      return;
    }
    if (/^page\\s+(background|bg)\\s+/i.test(line)) {
      document.body.style.background = line.replace(/^page\\s+(background|bg)\\s+/i, "").trim();
      return;
    }
    const title = line.match(/^(title|page\\s+title)\\s+\"([^\"]+)\"/i);
    if (title) { document.title = title[2]; return; }
    const text = line.match(/^text\\s+\"([^\"]+)\"(.*)$/i);
    if (text) {
      const el = document.createElement("div");
      el.textContent = text[1];
      el.style.position = "absolute";
      const rest = text[2] || "";
      if (/bold/i.test(rest)) el.style.fontWeight = "700";
      const size = rest.match(/size\\s+(\\d+)/i);
      if (size) el.style.fontSize = size[1] + "px";
      const color = rest.match(/color\\s+([^\\s]+)/i);
      if (color) el.style.color = color[1];
      const pos = rest.match(/at\\s+(-?\\d+(?:\\.\\d+)?)cm\\s+(-?\\d+(?:\\.\\d+)?)cm/i);
      const cm = 37.8;
      el.style.left = ((pos ? Number(pos[1]) : 2) * cm) + "px";
      el.style.top = ((pos ? Number(pos[2]) : 2) * cm) + "px";
      app.appendChild(el);
      return;
    }
    const btn = line.match(/^button\\s+\"([^\"]+)\"(.*)$/i);
    if (btn) {
      const el = document.createElement("button");
      el.textContent = btn[1];
      el.style.position = "absolute";
      const pos = (btn[2] || "").match(/at\\s+(-?\\d+(?:\\.\\d+)?)cm\\s+(-?\\d+(?:\\.\\d+)?)cm/i);
      const cm = 37.8;
      el.style.left = ((pos ? Number(pos[1]) : 2) * cm) + "px";
      el.style.top = ((pos ? Number(pos[2]) : 4) * cm) + "px";
      app.appendChild(el);
      return;
    }
    const image = line.match(/^image\\s+\"([^\"]+)\"(.*)$/i);
    if (image) {
      const el = document.createElement("img");
      el.src = image[1];
      el.style.position = "absolute";
      el.style.objectFit = "cover";
      const rest = image[2] || "";
      const size = rest.match(/size\\s+(\\d+(?:\\.\\d+)?)cm\\s+(\\d+(?:\\.\\d+)?)cm/i);
      const pos = rest.match(/at\\s+(-?\\d+(?:\\.\\d+)?)cm\\s+(-?\\d+(?:\\.\\d+)?)cm/i);
      const cm = 37.8;
      el.style.width = ((size ? Number(size[1]) : 4) * cm) + "px";
      el.style.height = ((size ? Number(size[2]) : 3) * cm) + "px";
      el.style.left = ((pos ? Number(pos[1]) : 2) * cm) + "px";
      el.style.top = ((pos ? Number(pos[2]) : 2) * cm) + "px";
      app.appendChild(el);
      return;
    }
  });
}
window.runPromptLang = runPromptLang;
`;

  const runtimeHtml = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>PromptLang Runtime</title>
  <style>body{margin:0;font-family:sans-serif;background:#f8fafc;color:#0f172a}#app{position:relative;min-height:100vh}button{padding:10px 14px;border-radius:8px;border:1px solid #cbd5e1;background:#0ea5e9;color:#fff}</style>
</head>
<body>
  <div id="app"></div>
  <script src="promptlang-runtime.js"></script>
  <script src="source.plang.js"></script>
  <script>runPromptLang(window.PROMPTLANG_SOURCE || "")</script>
</body>
</html>`;

  const sourceJs = `window.PROMPTLANG_SOURCE = ${JSON.stringify(source)};\n`;
  return { runtimeJs, runtimeHtml, sourceJs };
}

function transpileToTargets(source) {
  const structure = parsePromptToStructure(source);
  const bundle = buildHtmlBundle(structure);
  const runtime = buildPromptRuntimeFiles(source);
  const summary = `Title: ${structure.title}\nMode: ${structure.mode}\nTexts: ${structure.texts.length}\nButtons: ${structure.buttons.length}\nAPIs: ${structure.apis.length}`;
  const apiJson = JSON.stringify(structure.apis, null, 2);

  const tsApp = `export function renderApp(root: HTMLElement) {\n  root.innerHTML = \`${bundle.html.replaceAll("`", "\\`")}\`;\n}\n`;
  const nextIndex = `export default function Home() {\n  return (\n    <main style={{padding:24,fontFamily:'sans-serif'}}>\n      <h1>${escapeForString(structure.title)}</h1>\n      <p>Generated from PromptLang</p>\n    </main>\n  );\n}\n`;
  const nextPackage = `{
  "name": "promptlang-next-export",
  "private": true,
  "scripts": {"dev": "next dev", "build": "next build", "start": "next start"},
  "dependencies": {"next": "14.2.5", "react": "18.3.1", "react-dom": "18.3.1"}
}\n`;

  return {
    "web/index.html": bundle.html,
    "web/style.css": bundle.css,
    "web/app.js": bundle.js,
    "web/runtime/prompt-runtime.html": runtime.runtimeHtml,
    "web/runtime/promptlang-runtime.js": runtime.runtimeJs,
    "web/runtime/source.plang.js": runtime.sourceJs,
    "typescript/app.ts": tsApp,
    "typescript/tsconfig.json": `{"compilerOptions":{"target":"ES2020","module":"ESNext","strict":true}}\n`,
    "nextjs/package.json": nextPackage,
    "nextjs/pages/index.tsx": nextIndex,
    "python/main.py": `# PromptLang transpiled output\nprint(${JSON.stringify(structure.title)})\nprint(${JSON.stringify(summary)})\n`,
    "java/Main.java": `public class Main {\n  public static void main(String[] args) {\n    System.out.println("${escapeForString(structure.title)}");\n    System.out.println("${escapeForString(summary)}");\n  }\n}\n`,
    "c/main.c": `#include <stdio.h>\nint main(void){\n  printf("${escapeForString(structure.title)}\\n");\n  printf("${escapeForString(summary)}\\n");\n  return 0;\n}\n`,
    "cpp/main.cpp": `#include <iostream>\nint main(){\n  std::cout << "${escapeForString(structure.title)}" << std::endl;\n  std::cout << "${escapeForString(summary)}" << std::endl;\n  return 0;\n}\n`,
    "csharp/Program.cs": `using System;\nclass Program {\n  static void Main() {\n    Console.WriteLine("${escapeForString(structure.title)}");\n    Console.WriteLine("${escapeForString(summary)}");\n  }\n}\n`,
    "go/main.go": `package main\nimport \"fmt\"\nfunc main(){\n  fmt.Println(${JSON.stringify(structure.title)})\n  fmt.Println(${JSON.stringify(summary)})\n}\n`,
    "php/index.php": `<?php\necho \"${escapeForString(structure.title)}<br>\";\necho nl2br(${JSON.stringify(summary)});\n`,
    "ruby/main.rb": `puts ${JSON.stringify(structure.title)}\nputs ${JSON.stringify(summary)}\n`,
    "backend/apis.json": apiJson,
    "promptlang/source.plang": source,
    "README.txt": `This archive was exported from PromptLang Studio.\n\n${summary}\n`
  };
}

async function exportProjectZip() {
  const source = codeEditor.value;
  const files = transpileCache || transpileToTargets(source);
  const zip = new JSZip();
  Object.entries(files).forEach(([path, content]) => {
    zip.file(path, content);
  });
  zip.file("assets/custom-assets.json", JSON.stringify(customAssets, null, 2));
  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `promptlang-export-${Date.now()}.zip`;
  a.click();
  URL.revokeObjectURL(url);
}

function updateTranspileCache() {
  try {
    transpileCache = transpileToTargets(codeEditor.value);
  } catch (error) {
    transpileCache = null;
  }
}

function applyPreviewSize() {
  preview.classList.remove("frame-desktop", "frame-tablet", "frame-mobile");
  preview.classList.add(`frame-${previewSize.value}`);
}

function setDevelopMode(enabled) {
  developMode = enabled;
  developPlusBtn.classList.toggle("active", enabled);
  preview.classList.toggle("develop-mode", enabled);
  saveDraft();
}

function makePalettePresets() {
  return [
    ["#0f172a", "#38bdf8", "#f8fafc"],
    ["#1f2937", "#f59e0b", "#fff7ed"],
    ["#3b0764", "#f472b6", "#fdf2f8"],
    ["#064e3b", "#34d399", "#ecfdf5"],
    ["#7f1d1d", "#fb7185", "#fff1f2"],
    ["#1e1b4b", "#818cf8", "#eef2ff"],
    ["#082f49", "#22d3ee", "#ecfeff"],
    ["#14532d", "#84cc16", "#f7fee7"],
    ["#172554", "#60a5fa", "#eff6ff"],
    ["#4a044e", "#e879f9", "#fdf4ff"],
    ["#451a03", "#f97316", "#fff7ed"],
    ["#111827", "#f43f5e", "#fff1f2"]
  ];
}

function buildAssetsCatalog() {
  const list = [];
  for (let i = 1; i <= 220; i += 1) {
    list.push({
      id: `grad-${i}`,
      source: "generated",
      category: "gradient",
      name: `Gradient ${i}`,
      preview: `linear-gradient(${(i * 17) % 360}deg, hsl(${(i * 13) % 360} 85% 65%), hsl(${(i * 23) % 360} 82% 55%))`
    });
  }
  for (let i = 1; i <= 230; i += 1) {
    list.push({
      id: `box-${i}`,
      source: "generated",
      category: "box",
      name: `Color Box ${i}`,
      preview: `linear-gradient(135deg, hsl(${(i * 19) % 360} 85% 75%), hsl(${(i * 11) % 360} 85% 62%))`
    });
  }
  for (let i = 1; i <= 230; i += 1) {
    list.push({
      id: `shape-${i}`,
      source: "generated",
      category: "shape",
      name: `Shape ${i}`,
      preview: `radial-gradient(circle at 30% 30%, hsl(${(i * 21) % 360} 90% 70%), hsl(${(i * 27) % 360} 80% 45%))`
    });
  }
  for (let i = 1; i <= 230; i += 1) {
    list.push({
      id: `section-${i}`,
      source: "generated",
      category: "section",
      name: `Section ${i}`,
      preview: `linear-gradient(90deg, hsl(${(i * 5) % 360} 70% 92%), hsl(${(i * 7) % 360} 75% 84%))`
    });
  }
  for (let i = 1; i <= 220; i += 1) {
    list.push({
      id: `badge-${i}`,
      source: "generated",
      category: "badge",
      name: `Badge ${i}`,
      preview: `linear-gradient(135deg, hsl(${(i * 31) % 360} 88% 86%), hsl(${(i * 29) % 360} 80% 72%))`
    });
  }
  return list;
}

function svgDataUri(svg) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function buildIconAssets() {
  const iconNames = [
    "home", "settings", "search", "mail", "calendar", "user", "lock", "star", "rocket", "cloud",
    "code", "database", "shield", "spark", "heart", "camera", "music", "video", "shop", "map"
  ];
  const list = [];
  for (let i = 1; i <= 180; i += 1) {
    const label = iconNames[(i - 1) % iconNames.length];
    const colorA = `hsl(${(i * 19) % 360} 85% 62%)`;
    const colorB = `hsl(${(i * 11) % 360} 85% 48%)`;
    const badge = label.slice(0, 2).toUpperCase();
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 96'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='${colorA}'/><stop offset='100%' stop-color='${colorB}'/></linearGradient></defs><rect x='8' y='8' width='80' height='80' rx='24' fill='url(#g)'/><text x='48' y='56' text-anchor='middle' fill='white' font-family='Arial' font-weight='700' font-size='24'>${badge}</text></svg>`;
    list.push({
      id: `icon-${i}`,
      source: "real",
      category: "icon",
      name: `Icon ${i} ${label}`,
      preview: `linear-gradient(135deg, ${colorA}, ${colorB})`,
      imageUrl: svgDataUri(svg)
    });
  }
  return list;
}

function buildTemplateAssets() {
  const themes = ["SaaS", "Ecommerce", "Portfolio", "Dashboard", "Startup", "Agency"];
  const list = [];
  for (let i = 1; i <= 120; i += 1) {
    const theme = themes[(i - 1) % themes.length];
    const c1 = `hsl(${(i * 17) % 360} 90% 95%)`;
    const c2 = `hsl(${(i * 29) % 360} 85% 84%)`;
    const title = `${theme} Template ${i}`;
    const code = `hero "${title}" "Built from Asset Studio"\ncard "Feature" "Real pack template" at 9cm 3cm\nbutton "Launch" at 2cm 6cm`;
    list.push({
      id: `template-${i}`,
      source: "real",
      category: "template",
      name: title,
      preview: `linear-gradient(135deg, ${c1}, ${c2})`,
      templateCode: code
    });
  }
  return list;
}

function buildIllustrationAssets() {
  const topics = ["workflow", "analytics", "commerce", "chat", "security", "deploy", "growth", "team"];
  const list = [];
  for (let i = 1; i <= 90; i += 1) {
    const topic = topics[(i - 1) % topics.length];
    const a = `hsl(${(i * 23) % 360} 92% 72%)`;
    const b = `hsl(${(i * 13) % 360} 85% 56%)`;
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 280'><defs><linearGradient id='bg' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='${a}'/><stop offset='100%' stop-color='${b}'/></linearGradient></defs><rect width='480' height='280' rx='24' fill='url(#bg)'/><circle cx='110' cy='90' r='44' fill='rgba(255,255,255,0.35)'/><rect x='182' y='62' width='210' height='24' rx='12' fill='rgba(255,255,255,0.82)'/><rect x='182' y='102' width='162' height='18' rx='9' fill='rgba(255,255,255,0.68)'/><rect x='70' y='168' width='332' height='72' rx='16' fill='rgba(255,255,255,0.24)'/><text x='240' y='212' text-anchor='middle' fill='white' font-family='Arial' font-size='22' font-weight='700'>${topic.toUpperCase()}</text></svg>`;
    list.push({
      id: `illustration-${i}`,
      source: "real",
      category: "illustration",
      name: `Illustration ${i} ${topic}`,
      preview: `linear-gradient(135deg, ${a}, ${b})`,
      imageUrl: svgDataUri(svg)
    });
  }
  return list;
}

function updateAssetSourceInfo() {
  if (!assetSourceInfo) {
    return;
  }
  const realCount = assetsCatalog.filter((a) => a.source === "real").length;
  const generatedCount = assetsCatalog.length - realCount;
  assetSourceInfo.textContent = `Gen ${generatedCount} | Real ${realCount}`;
}

function addAssetsIfMissing(items) {
  const existing = new Set(assetsCatalog.map((a) => a.id));
  let added = 0;
  items.forEach((item) => {
    if (!existing.has(item.id)) {
      assetsCatalog.push(item);
      added += 1;
    }
  });
  return added;
}

function loadRealAssetPack(kind) {
  let added = 0;
  if (kind === "icon" || kind === "all") {
    added += addAssetsIfMissing(buildIconAssets());
    loadedRealPacks.icon = true;
  }
  if (kind === "template" || kind === "all") {
    added += addAssetsIfMissing(buildTemplateAssets());
    loadedRealPacks.template = true;
  }
  if (kind === "illustration" || kind === "all") {
    added += addAssetsIfMissing(buildIllustrationAssets());
    loadedRealPacks.illustration = true;
  }
  updateAssetSourceInfo();
  saveDraft();
  return added;
}

function applyRandomTheme() {
  const p = palettePresets[Math.floor(Math.random() * palettePresets.length)];
  const gradient = `linear-gradient(135deg, ${p[1]} 0%, ${p[2]} 100%)`;
  preview.style.background = gradient;
  preview.style.color = p[0];
  appendCommandForCurrentPage(`page background ${gradient}`);
  appendCommandForCurrentPage(`page color ${p[0]}`);
  pushHistoryState();
}

function applyPalettePage() {
  const p = palettePresets[Math.floor(Math.random() * palettePresets.length)];
  const script = `/website\n#page ${currentPage}\npage color ${p[0]}\npage background linear-gradient(140deg, ${p[2]}, ${p[1]})\nhero \"Colorful Experience\" \"Asset-driven design system\"\ncard \"Palette\" \"${p.join(" | ")}\" at 9cm 3cm\nbutton \"Start Building\" at 2cm 6.5cm`;
  codeEditor.value = script;
  runProgram();
  pushHistoryState();
}

function renderPalettePresets() {
  if (!colorfulPresets) {
    return;
  }
  colorfulPresets.innerHTML = "";
  palettePresets.forEach((palette, idx) => {
    const card = document.createElement("button");
    card.className = "preset-card";
    card.innerHTML = `<div class="preset-swatches"><span class="preset-swatch" style="background:${palette[0]}"></span><span class="preset-swatch" style="background:${palette[1]}"></span><span class="preset-swatch" style="background:${palette[2]}"></span></div><span>Theme ${idx + 1}</span>`;
    card.addEventListener("click", () => {
      const gradient = `linear-gradient(135deg, ${palette[1]}, ${palette[2]})`;
      preview.style.background = gradient;
      preview.style.color = palette[0];
      appendCommandForCurrentPage(`page background ${gradient}`);
      appendCommandForCurrentPage(`page color ${palette[0]}`);
      pushHistoryState();
    });
    colorfulPresets.appendChild(card);
  });
}

function applyAsset(asset) {
  if (asset.category === "gradient") {
    preview.style.background = asset.preview;
    appendCommandForCurrentPage(`page background ${asset.preview}`);
    pushHistoryState();
    return;
  }

  if (asset.category === "box") {
    const node = document.createElement("div");
    node.style.width = "180px";
    node.style.height = "120px";
    node.style.borderRadius = "14px";
    node.style.background = asset.preview;
    node.style.boxShadow = "0 10px 24px rgba(0,0,0,0.16)";
    placeNode(node, placeCursor.x * CM, placeCursor.y * CM);
    appendCommandForCurrentPage(`box color #ddd at ${cmFromPx(parseFloat(node.style.left))}cm ${cmFromPx(parseFloat(node.style.top))}cm size 5cm 3cm`);
    return;
  }

  if (asset.category === "shape") {
    const node = document.createElement("div");
    node.style.width = "118px";
    node.style.height = "118px";
    node.style.borderRadius = "50%";
    node.style.background = asset.preview;
    placeNode(node, placeCursor.x * CM, placeCursor.y * CM);
    appendCommandForCurrentPage(`box color #eee at ${cmFromPx(parseFloat(node.style.left))}cm ${cmFromPx(parseFloat(node.style.top))}cm size 3cm 3cm`);
    return;
  }

  if (asset.category === "section") {
    const node = document.createElement("div");
    node.style.width = "100%";
    node.style.maxWidth = "560px";
    node.style.height = "110px";
    node.style.borderRadius = "10px";
    node.style.background = asset.preview;
    placeNode(node, placeCursor.x * CM, placeCursor.y * CM);
    appendCommandForCurrentPage(`card "${asset.name}" "section block" at ${cmFromPx(parseFloat(node.style.left))}cm ${cmFromPx(parseFloat(node.style.top))}cm`);
    return;
  }

  if (asset.category === "icon") {
    const icon = document.createElement("img");
    icon.src = asset.imageUrl || "https://placehold.co/96x96/png";
    icon.alt = asset.name;
    icon.style.width = "72px";
    icon.style.height = "72px";
    icon.style.objectFit = "contain";
    icon.style.borderRadius = "12px";
    placeNode(icon, placeCursor.x * CM, placeCursor.y * CM);
    appendCommandForCurrentPage(`image "${icon.src}" at ${cmFromPx(parseFloat(icon.style.left))}cm ${cmFromPx(parseFloat(icon.style.top))}cm size 2cm 2cm`);
    return;
  }

  if (asset.category === "illustration") {
    const img = document.createElement("img");
    img.src = asset.imageUrl || "https://placehold.co/480x280/png";
    img.alt = asset.name;
    img.style.width = "220px";
    img.style.height = "128px";
    img.style.objectFit = "cover";
    img.style.borderRadius = "12px";
    placeNode(img, placeCursor.x * CM, placeCursor.y * CM);
    appendCommandForCurrentPage(`image "${img.src}" at ${cmFromPx(parseFloat(img.style.left))}cm ${cmFromPx(parseFloat(img.style.top))}cm size 6cm 3.6cm`);
    return;
  }

  if (asset.category === "template") {
    const lines = asset.templateCode || "hero \"Template\" \"Generated\"";
    ensurePageSection(currentPage);
    const sep = codeEditor.value.endsWith("\n") || codeEditor.value.length === 0 ? "" : "\n";
    codeEditor.value = `${codeEditor.value}${sep}${lines}`;
    updateStats();
    saveDraft();
    maybeAutoRun();
    pushHistoryState();
    return;
  }

  const badge = document.createElement("span");
  badge.textContent = asset.name;
  badge.style.display = "inline-block";
  badge.style.padding = "5px 10px";
  badge.style.borderRadius = "999px";
  badge.style.background = asset.preview;
  badge.style.fontWeight = "700";
  placeNode(badge, placeCursor.x * CM, placeCursor.y * CM);
  appendCommandForCurrentPage(`badge "${asset.name}" at ${cmFromPx(parseFloat(badge.style.left))}cm ${cmFromPx(parseFloat(badge.style.top))}cm`);
}

function getFilteredAssets() {
  if (!assetCategory || !assetSearch) {
    return [];
  }
  const q = assetSearch.value.trim().toLowerCase();
  const cat = assetCategory.value;
  const src = assetSource?.value || "all";
  const favOnly = Boolean(favoritesOnlyToggle?.checked);
  return assetsCatalog.filter((asset) => {
    if (cat !== "all" && asset.category !== cat) {
      return false;
    }
    if (src !== "all" && (asset.source || "generated") !== src) {
      return false;
    }
    if (favOnly && !favoriteAssets.has(asset.id)) {
      return false;
    }
    if (!q) {
      return true;
    }
    return asset.name.toLowerCase().includes(q) || asset.id.includes(q) || asset.category.includes(q);
  });
}

function toggleFavoriteAsset(assetId) {
  if (favoriteAssets.has(assetId)) {
    favoriteAssets.delete(assetId);
  } else {
    favoriteAssets.add(assetId);
  }
  saveDraft();
  renderAssetGallery();
}

function shiftAssetPage(delta) {
  const total = getFilteredAssets().length;
  const pagesCount = Math.max(1, Math.ceil(total / ASSET_PAGE_SIZE));
  assetPage = Math.min(pagesCount, Math.max(1, assetPage + delta));
  renderAssetGallery();
}

function addAssetPack() {
  const filtered = getFilteredAssets();
  const source = filtered.filter((asset) => asset.category !== "gradient");
  const pool = source.length > 0 ? source : filtered;
  if (pool.length === 0) {
    return;
  }

  const pickCount = Math.min(12, pool.length);
  const shuffled = pool.slice().sort(() => Math.random() - 0.5).slice(0, pickCount);
  const originalCursor = { ...placeCursor };
  shuffled.forEach((asset, idx) => {
    placeCursor = {
      x: originalCursor.x + (idx % 4) * 3.2,
      y: originalCursor.y + Math.floor(idx / 4) * 2.4
    };
    applyAsset(asset);
  });
  placeCursor = originalCursor;
  pushHistoryState();
}

function renderAssetGallery() {
  if (!assetGallery || !assetCategory || !assetSearch) {
    return;
  }
  const filtered = getFilteredAssets();
  const pagesCount = Math.max(1, Math.ceil(filtered.length / ASSET_PAGE_SIZE));
  assetPage = Math.min(pagesCount, Math.max(1, assetPage));
  const start = (assetPage - 1) * ASSET_PAGE_SIZE;
  const onPage = filtered.slice(start, start + ASSET_PAGE_SIZE);

  if (assetPageInfo) {
    assetPageInfo.textContent = `Page ${assetPage} / ${pagesCount}`;
  }
  if (assetResultInfo) {
    assetResultInfo.textContent = `${filtered.length} assets matched`;
  }
  if (assetPrevBtn) {
    assetPrevBtn.disabled = assetPage <= 1;
  }
  if (assetNextBtn) {
    assetNextBtn.disabled = assetPage >= pagesCount;
  }

  assetGallery.innerHTML = "";
  onPage.forEach((asset) => {
    const card = document.createElement("button");
    card.className = "asset-card";
    card.draggable = true;
    card.innerHTML = `<div class="asset-card-head"><strong>${asset.name}</strong><span class="asset-fav ${favoriteAssets.has(asset.id) ? "active" : ""}" title="favorite">★</span></div><div class="asset-preview" style="background:${asset.preview}"></div><div>${asset.category}</div>`;
    card.addEventListener("dragstart", (event) => {
      event.dataTransfer?.setData("text/asset-id", asset.id);
      event.dataTransfer?.setData("text/plain", asset.id);
    });
    const favBtn = card.querySelector(".asset-fav");
    if (favBtn) {
      favBtn.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleFavoriteAsset(asset.id);
      });
    }
    card.addEventListener("click", () => applyAsset(asset));
    assetGallery.appendChild(card);
  });
}

function findAssetById(id) {
  return assetsCatalog.find((asset) => asset.id === id) || null;
}

function logOrchestrator(message) {
  if (!orchestratorLog) {
    return;
  }
  const item = document.createElement("div");
  item.className = "orchestrator-item";
  item.textContent = message;
  orchestratorLog.appendChild(item);
  orchestratorLog.scrollTop = orchestratorLog.scrollHeight;
}

function setOrchestratorStatus(message) {
  if (orchestratorStatus) {
    orchestratorStatus.textContent = message;
  }
}

function inferAssetCategory(url) {
  const u = url.toLowerCase();
  if (u.endsWith(".svg") || u.includes("icon")) {
    return "icon";
  }
  if (u.includes("illustration") || u.includes("art") || u.includes("hero")) {
    return "illustration";
  }
  return "illustration";
}

function addInternetAssetFromUrl() {
  const url = internetAssetUrl?.value.trim();
  if (!url) {
    return;
  }
  const category = inferAssetCategory(url);
  const id = `internet-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  const asset = {
    id,
    source: "real",
    category,
    name: `Internet ${category} ${assetsCatalog.length + 1}`,
    preview: "linear-gradient(135deg,#dbeafe,#bfdbfe)",
    imageUrl: url
  };
  customAssets.push(asset);
  addAssetsIfMissing([asset]);
  updateAssetSourceInfo();
  assetPage = 1;
  renderAssetGallery();
  saveDraft();
  internetAssetUrl.value = "";
  pushAi("bot", "Internet asset added to your permanent asset library.");
}

function buildCustomSvg(prompt, i) {
  const a = `hsl(${(i * 29) % 360} 90% 68%)`;
  const b = `hsl(${(i * 11) % 360} 85% 52%)`;
  const title = sanitizeHtml(prompt.slice(0, 18).toUpperCase() || "CUSTOM");
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='${a}'/><stop offset='100%' stop-color='${b}'/></linearGradient></defs><rect width='640' height='360' rx='26' fill='url(#g)'/><circle cx='132' cy='124' r='64' fill='rgba(255,255,255,0.35)'/><rect x='234' y='88' width='280' height='32' rx='16' fill='rgba(255,255,255,0.84)'/><rect x='234' y='136' width='220' height='24' rx='12' fill='rgba(255,255,255,0.72)'/><rect x='96' y='218' width='448' height='86' rx='16' fill='rgba(255,255,255,0.22)'/><text x='320' y='270' text-anchor='middle' fill='white' font-family='Arial' font-size='28' font-weight='700'>${title}</text></svg>`;
  return svgDataUri(svg);
}

async function generateCustomAssetFromPrompt() {
  const prompt = customAssetPrompt?.value.trim();
  if (!prompt) {
    return;
  }
  const id = `custom-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  const imageUrl = buildCustomSvg(prompt, assetsCatalog.length + 1);
  const asset = {
    id,
    source: "real",
    category: "illustration",
    name: `Custom ${prompt.slice(0, 28)}`,
    preview: "linear-gradient(135deg,#f0f9ff,#e0f2fe)",
    imageUrl,
    customPrompt: prompt
  };
  customAssets.push(asset);
  addAssetsIfMissing([asset]);
  updateAssetSourceInfo();
  assetPage = 1;
  renderAssetGallery();
  saveDraft();
  customAssetPrompt.value = "";
  pushAi("bot", "Custom asset generated and saved permanently.");
}

function buildTaskListFromGoal(goal) {
  const base = [
    "Design homepage section system",
    "Create educational hero and content blocks",
    "Add backend APIs for users, courses, progress",
    "Generate interactive dashboard widgets",
    "Create mini 3D scene and game objects",
    "Add animation and particles effects",
    "Add forms, auth, and validation flow",
    "Optimize visual hierarchy and responsive layout"
  ];
  const g = goal.toLowerCase();
  if (g.includes("game")) {
    base.push("Add player movement and enemy logic in 2D/3D modes");
  }
  if (g.includes("voice")) {
    base.push("Add voice-focused UI and media components");
  }
  if (g.includes("backend") || g.includes("api")) {
    base.push("Expand API surface and mock payload quality");
  }
  return base.map((task) => ({ id: orchestratorTaskCounter++, task }));
}

async function generateTaskSnippet(taskText, workerId, goal) {
  const prompt = `Project goal: ${goal}\nTask: ${taskText}\nGenerate only PromptLang code with mode tags when needed. Include website + backend + game/animation when relevant.`;
  try {
    const context = codeEditor.value.slice(0, 7000);
    const generated = orchestratorSwarmToggle?.checked
      ? await callSwarmAi("generate", prompt, context)
      : await askAi("generate", prompt);
    if (generated && generated.trim()) {
      rememberAiEvent(`worker-${workerId}`, `Completed task: ${taskText}`);
      return generated.trim();
    }
  } catch (error) {
    logOrchestrator(`Worker ${workerId}: AI fallback used for task '${taskText}'.`);
    rememberAiEvent(`worker-${workerId}`, `Fallback for task: ${taskText}`);
  }
  return generateFromPrompt(`${goal} ${taskText}`);
}

function appendSnippetToEditor(snippet, taskText, workerId) {
  const clean = snippet.replace(/```[a-z]*|```/gi, "").trim();
  if (!clean) {
    return;
  }
  const sep = codeEditor.value.endsWith("\n") || codeEditor.value.length === 0 ? "" : "\n";
  codeEditor.value = `${codeEditor.value}${sep}\n# worker-${workerId}: ${taskText}\n${clean}\n`;
  updateStats();
  saveDraft();
  runProgram();
}

function runAutoTestsForCycle(cycle) {
  runProgram();
  const errors = Array.from(errorList.querySelectorAll("li")).map((el) => el.textContent || "");
  const hasProblems = errors.some((x) => !x.includes("No parser errors"));
  if (hasProblems) {
    logOrchestrator(`Cycle ${cycle}: tests found issues, applying debug guidance.`);
    const debug = buildDebugAdvice();
    if (debug && !debug.includes("No current errors")) {
      const sep = codeEditor.value.endsWith("\n") || codeEditor.value.length === 0 ? "" : "\n";
      codeEditor.value = `${codeEditor.value}${sep}\n# auto-debug notes\n# ${debug.replaceAll("\n", "\n# ")}\n`;
      runProgram();
    }
  } else {
    logOrchestrator(`Cycle ${cycle}: tests passed.`);
  }
}

async function runOrchestrator() {
  if (orchestratorRunning) {
    return;
  }
  const goal = orchestratorGoal?.value.trim() || "Build a complete educational platform";
  const workerCount = Math.max(1, Math.min(64, Number(orchestratorAgents?.value || 8)));
  const iterations = Math.max(1, Math.min(10, Number(orchestratorIterations?.value || 2)));
  orchestratorRunning = true;
  setOrchestratorStatus("Running");
  logOrchestrator(`Started orchestration with ${workerCount} workers for ${iterations} cycles.`);
  rememberAiEvent("orchestrator", `Started goal: ${goal}`);

  for (let cycle = 1; cycle <= iterations; cycle += 1) {
    if (!orchestratorRunning) {
      break;
    }
    if (orchestratorLoopToggle?.checked || cycle === 1) {
      orchestratorQueue.push(...buildTaskListFromGoal(`${goal} cycle ${cycle}`));
    }
    logOrchestrator(`Cycle ${cycle}: queued ${orchestratorQueue.length} tasks.`);

    const workers = [];
    for (let w = 1; w <= workerCount; w += 1) {
      workers.push((async () => {
        while (orchestratorRunning && orchestratorQueue.length > 0) {
          const current = orchestratorQueue.shift();
          if (!current) {
            break;
          }
          logOrchestrator(`Worker ${w}: ${current.task}`);
          const snippet = await generateTaskSnippet(current.task, w, goal);
          if (!orchestratorRunning) {
            break;
          }
          appendSnippetToEditor(snippet, current.task, w);
        }
      })());
    }

    await Promise.all(workers);
    if (!orchestratorRunning) {
      break;
    }

    if (orchestratorAutoTestToggle?.checked) {
      runAutoTestsForCycle(cycle);
    }
    logOrchestrator(`Cycle ${cycle}: complete.`);
  }

  orchestratorRunning = false;
  setOrchestratorStatus("Idle");
  logOrchestrator("Orchestration finished.");
  rememberAiEvent("orchestrator", "Finished orchestration run");
}

function stopOrchestrator() {
  orchestratorRunning = false;
  orchestratorQueue = [];
  setOrchestratorStatus("Stopped");
  logOrchestrator("Orchestration stopped by user.");
  rememberAiEvent("orchestrator", "Stopped by user");
}

function submitLiveChange() {
  const change = liveChangeInput?.value.trim();
  if (!change) {
    return;
  }
  orchestratorQueue.push({ id: orchestratorTaskCounter++, task: `Live change: ${change}` });
  logOrchestrator(`Queued live change: ${change}`);
  rememberAiEvent("live-change", change);
  liveChangeInput.value = "";
}

function rebindPreviewNodes() {
  Array.from(preview.querySelectorAll(".render-node")).forEach((node) => {
    makeNodeDraggable(node);
  });
}

function pushHistoryState() {
  const state = {
    previewHTML: preview.innerHTML,
    code: codeEditor.value,
    currentPage,
    zCounter: Array.from(preview.querySelectorAll(".render-node")).length
  };
  if (historyIndex < historyStack.length - 1) {
    historyStack = historyStack.slice(0, historyIndex + 1);
  }
  historyStack.push(state);
  historyIndex = historyStack.length - 1;
}

function restoreHistoryState(state) {
  preview.innerHTML = state.previewHTML;
  codeEditor.value = state.code;
  currentPage = state.currentPage;
  renderPageOptions();
  rebindPreviewNodes();
  setSelectedNode(null);
  updateStats();
  saveDraft();
}

function undoHistory() {
  if (historyIndex <= 0) {
    return;
  }
  historyIndex -= 1;
  restoreHistoryState(historyStack[historyIndex]);
}

function redoHistory() {
  if (historyIndex >= historyStack.length - 1) {
    return;
  }
  historyIndex += 1;
  restoreHistoryState(historyStack[historyIndex]);
}

function alignSelected(kind) {
  if (!selectedNode) {
    return;
  }
  const rect = preview.getBoundingClientRect();
  const w = selectedNode.offsetWidth;
  const h = selectedNode.offsetHeight;
  let x = parseFloat(selectedNode.style.left || "0");
  let y = parseFloat(selectedNode.style.top || "0");
  if (kind === "left") x = 8;
  if (kind === "center") x = Math.max(8, (rect.width - w) / 2);
  if (kind === "right") x = Math.max(8, rect.width - w - 8);
  if (kind === "top") y = 8;
  if (kind === "middle") y = Math.max(8, (rect.height - h) / 2);
  if (kind === "bottom") y = Math.max(8, rect.height - h - 8);
  selectedNode.style.left = `${x}px`;
  selectedNode.style.top = `${y}px`;
  pushHistoryState();
}

function duplicateSelectedNode() {
  if (!selectedNode) {
    return;
  }
  const clone = selectedNode.cloneNode(true);
  clone.style.left = `${parseFloat(selectedNode.style.left || "0") + 16}px`;
  clone.style.top = `${parseFloat(selectedNode.style.top || "0") + 16}px`;
  preview.appendChild(clone);
  makeNodeDraggable(clone);
  setSelectedNode(clone);
  pushHistoryState();
}

function deleteSelectedNode() {
  if (!selectedNode) {
    return;
  }
  selectedNode.remove();
  selectedNode = null;
  pushHistoryState();
}

function reorderSelectedNode(direction) {
  if (!selectedNode) {
    return;
  }
  const siblings = Array.from(preview.querySelectorAll(".render-node"));
  if (siblings.length < 2) {
    return;
  }
  const index = siblings.indexOf(selectedNode);
  if (direction === "front" && index < siblings.length - 1) {
    siblings[index + 1].after(selectedNode);
  }
  if (direction === "back" && index > 0) {
    siblings[index - 1].before(selectedNode);
  }
  pushHistoryState();
}

function exportCurrentPageHtml() {
  const html = `<!doctype html>\n<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${currentPage}</title></head><body><div style="position:relative;min-height:100vh;">${preview.innerHTML}</div></body></html>`;
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${currentPage || "page"}.html`;
  a.click();
  URL.revokeObjectURL(url);
}

function buildStudioSnapshot() {
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    code: codeEditor.value,
    mode: modeSelect.value,
    builderTarget: builderTarget.value,
    previewSize: previewSize.value,
    autoRun: autoRunToggle.checked,
    developMode,
    backgroundCode: backgroundCodeToggle.checked,
    snapToGrid,
    showGrid: showGridToggle.checked,
    pages,
    currentPage,
    trainingPairs,
    favoriteAssets: Array.from(favoriteAssets),
    favoritesOnly: Boolean(favoritesOnlyToggle?.checked),
    assetSource: assetSource?.value || "all",
    loadedRealPacks,
    customAssets,
    orchestratorGoal: orchestratorGoal?.value || "",
    orchestratorAgents: orchestratorAgents?.value || "8",
    orchestratorIterations: orchestratorIterations?.value || "2",
    orchestratorLoop: Boolean(orchestratorLoopToggle?.checked),
    orchestratorAutoTest: Boolean(orchestratorAutoTestToggle?.checked),
    orchestratorSwarm: Boolean(orchestratorSwarmToggle?.checked),
    aiSharedMemory
  };
}

function exportStudioSnapshot() {
  const snapshot = buildStudioSnapshot();
  const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `promptlang-studio-snapshot-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function applyStudioSnapshot(snapshot) {
  if (!snapshot || typeof snapshot !== "object") {
    throw new Error("Invalid snapshot file.");
  }

  if (typeof snapshot.code === "string") {
    codeEditor.value = snapshot.code;
  }
  if (typeof snapshot.mode === "string") {
    modeSelect.value = snapshot.mode;
    modeBadge.textContent = snapshot.mode;
  }
  if (typeof snapshot.builderTarget === "string") {
    builderTarget.value = snapshot.builderTarget;
  }
  if (typeof snapshot.previewSize === "string") {
    previewSize.value = snapshot.previewSize;
  }
  if (typeof snapshot.autoRun === "boolean") {
    autoRunToggle.checked = snapshot.autoRun;
  }
  if (typeof snapshot.backgroundCode === "boolean") {
    backgroundCodeToggle.checked = snapshot.backgroundCode;
  }
  if (typeof snapshot.snapToGrid === "boolean") {
    snapToGrid = snapshot.snapToGrid;
    snapGridToggle.checked = snapshot.snapToGrid;
  }
  if (typeof snapshot.showGrid === "boolean") {
    showGridToggle.checked = snapshot.showGrid;
    preview.classList.toggle("grid-enabled", snapshot.showGrid);
  }
  if (Array.isArray(snapshot.pages) && snapshot.pages.length > 0) {
    pages = snapshot.pages;
  }
  if (typeof snapshot.currentPage === "string" && pages.includes(snapshot.currentPage)) {
    currentPage = snapshot.currentPage;
  } else {
    currentPage = pages[0] || "home";
  }
  if (Array.isArray(snapshot.trainingPairs)) {
    trainingPairs = snapshot.trainingPairs.filter((x) => x && typeof x.instruction === "string" && typeof x.output === "string");
    trainCount.textContent = `${trainingPairs.length} training pairs`;
  }
  if (Array.isArray(snapshot.favoriteAssets)) {
    favoriteAssets = new Set(snapshot.favoriteAssets);
  }
  if (typeof snapshot.favoritesOnly === "boolean" && favoritesOnlyToggle) {
    favoritesOnlyToggle.checked = snapshot.favoritesOnly;
  }
  if (typeof snapshot.assetSource === "string" && assetSource) {
    assetSource.value = snapshot.assetSource;
  }
  if (snapshot.loadedRealPacks && typeof snapshot.loadedRealPacks === "object") {
    loadedRealPacks = {
      icon: Boolean(snapshot.loadedRealPacks.icon),
      template: Boolean(snapshot.loadedRealPacks.template),
      illustration: Boolean(snapshot.loadedRealPacks.illustration)
    };
    if (loadedRealPacks.icon) {
      loadRealAssetPack("icon");
    }
    if (loadedRealPacks.template) {
      loadRealAssetPack("template");
    }
    if (loadedRealPacks.illustration) {
      loadRealAssetPack("illustration");
    }
  }
  if (Array.isArray(snapshot.customAssets)) {
    customAssets = snapshot.customAssets;
    addAssetsIfMissing(customAssets);
  }
  if (typeof snapshot.orchestratorGoal === "string" && orchestratorGoal) {
    orchestratorGoal.value = snapshot.orchestratorGoal;
  }
  if (typeof snapshot.orchestratorAgents === "string" && orchestratorAgents) {
    orchestratorAgents.value = snapshot.orchestratorAgents;
  }
  if (typeof snapshot.orchestratorIterations === "string" && orchestratorIterations) {
    orchestratorIterations.value = snapshot.orchestratorIterations;
  }
  if (typeof snapshot.orchestratorLoop === "boolean" && orchestratorLoopToggle) {
    orchestratorLoopToggle.checked = snapshot.orchestratorLoop;
  }
  if (typeof snapshot.orchestratorAutoTest === "boolean" && orchestratorAutoTestToggle) {
    orchestratorAutoTestToggle.checked = snapshot.orchestratorAutoTest;
  }
  if (typeof snapshot.orchestratorSwarm === "boolean" && orchestratorSwarmToggle) {
    orchestratorSwarmToggle.checked = snapshot.orchestratorSwarm;
  }
  if (Array.isArray(snapshot.aiSharedMemory)) {
    aiSharedMemory = snapshot.aiSharedMemory.slice(-AI_MEMORY_LIMIT);
  }
  if (typeof snapshot.developMode === "boolean") {
    setDevelopMode(snapshot.developMode);
  }

  applyPreviewSize();
  renderPageOptions();
  runProgram();
  updateAssetSourceInfo();
  renderAssetGallery();
  updateStats();
  saveDraft();
  pushHistoryState();
}

async function importStudioSnapshot(file) {
  if (!file) {
    return;
  }
  const text = await file.text();
  const data = JSON.parse(text);
  applyStudioSnapshot(data);
}

function encodeShareState(payload) {
  const text = JSON.stringify(payload);
  return btoa(unescape(encodeURIComponent(text)));
}

function decodeShareState(token) {
  const json = decodeURIComponent(escape(atob(token)));
  return JSON.parse(json);
}

function buildPreviewShareLink() {
  const payload = {
    code: codeEditor.value,
    mode: modeSelect.value,
    previewSize: previewSize.value,
    currentPage
  };
  const encoded = encodeShareState(payload);
  const url = new URL(window.location.href);
  url.searchParams.set("share", encoded);
  url.searchParams.set("view", "preview");
  return url.toString();
}

async function createSharePreviewLink() {
  const link = buildPreviewShareLink();
  try {
    await navigator.clipboard.writeText(link);
    pushAi("bot", "Preview-only share link copied to clipboard.");
  } catch (error) {
    window.prompt("Copy this preview-only link:", link);
  }
}

function enablePreviewOnlyMode() {
  document.body.classList.add("preview-only");
  codeEditor.readOnly = true;
  aiInput.disabled = true;
  setDevelopMode(false);
}

function applyShareFromUrlIfAny() {
  const params = new URLSearchParams(window.location.search);
  const share = params.get("share");
  const view = params.get("view");
  if (!share) {
    return;
  }
  try {
    const data = decodeShareState(share);
    if (typeof data.code === "string") {
      codeEditor.value = data.code;
    }
    if (typeof data.mode === "string") {
      modeSelect.value = data.mode;
      modeBadge.textContent = data.mode;
    }
    if (typeof data.previewSize === "string") {
      previewSize.value = data.previewSize;
    }
    if (typeof data.currentPage === "string") {
      currentPage = data.currentPage;
      renderPageOptions();
    }
    runProgram();
    if (view === "preview") {
      enablePreviewOnlyMode();
    }
  } catch (error) {
    pushAi("bot", `Share link decode failed: ${error.message}`);
  }
}

async function importFilesFromPicker() {
  const files = Array.from(importFilesInput?.files || []);
  if (files.length === 0) {
    return;
  }
  let loadedCode = "";
  for (const file of files) {
    const name = file.name.toLowerCase();
    if (name.endsWith(".plang")) {
      loadedCode += `\n${await file.text()}\n`;
      continue;
    }
    if (name.endsWith(".zip") && typeof JSZip !== "undefined") {
      const z = await JSZip.loadAsync(await file.arrayBuffer());
      const candidates = Object.values(z.files).filter((f) => !f.dir && /\.plang$|source\.plang$/i.test(f.name));
      if (candidates.length > 0) {
        loadedCode += `\n${await candidates[0].async("string")}\n`;
      }
      continue;
    }
    if (/\.(txt|md|html|css|js|py|java|c|cpp|json)$/i.test(name)) {
      const txt = await file.text();
      const prompt = `Convert this into PromptLang code preserving intent:\n\n${txt.slice(0, 12000)}`;
      const generated = await askAi("generate", prompt);
      loadedCode += `\n${generated || ""}\n`;
    }
  }

  if (loadedCode.trim()) {
    codeEditor.value = loadedCode.trim();
    runProgram();
    pushAi("bot", "Files imported and converted into PromptLang.");
  }
  importFilesInput.value = "";
}

function applyTemplate(name) {
  const templates = {
    landing: `/website\n#page home\npage background #f8fafc\nhero "Build Better" "Launch in minutes"\nbutton "Start" at 2cm 6cm\ncard "Fast" "Prompt driven" at 9cm 3cm\ncard "Reliable" "Real AI support" at 9cm 6cm`,
    dashboard: `/website\n#page home\npage background #f1f5f9\ntext "Dashboard" bold size 38 color #0f172a at 1.5cm 1.6cm\nbox color #ffffff at 1.5cm 3cm size 6cm 3.6cm\nbox color #ffffff at 8cm 3cm size 6cm 3.6cm\nchart bar 12,22,35`,
    ecommerce: `/website\n#page home\npage background #fff7ed\nhero "Storefront" "Sell with ease"\nbutton "Shop Now" at 2cm 6cm\ncard "Product A" "$29" at 9cm 3cm\ncard "Product B" "$39" at 9cm 6cm`,
    saas: `/website\n#page home\npage background #eff6ff\nhero "AI SaaS" "Scale your workflow"\nbadge "new" at 2cm 1.2cm\ninput "Work email" at 2cm 7cm width 7cm\nbutton "Request Demo" at 2cm 8.4cm`
  };
  codeEditor.value = templates[name] || codeEditor.value;
  modeSelect.value = "website";
  modeBadge.textContent = "website";
  currentPage = "home";
  renderPageOptions();
  runProgram();
  pushHistoryState();
}

function renderToolLibraryList(filterText = "") {
  const baseTools = [
    "navbar", "hero", "footer", "pricing", "faq", "auth", "search", "cart", "gallery", "blog",
    "dashboard", "analytics", "sidebar", "profile", "chat", "notification", "timeline", "kanban", "calendar", "maps",
    "video-player", "audio-player", "websocket", "dark-mode", "themes", "localization", "seo", "sitemap", "router", "state-manager"
  ];
  const largeList = [];
  for (let i = 0; i < 34; i += 1) {
    baseTools.forEach((t) => largeList.push(`${t}-${i + 1}`));
  }
  const q = filterText.trim().toLowerCase();
  const shown = q ? largeList.filter((t) => t.includes(q)).slice(0, 220) : largeList.slice(0, 120);

  toolLibrary.innerHTML = "";
  shown.forEach((name) => {
    const chip = document.createElement("button");
    chip.className = "tool-chip";
    chip.textContent = name;
    chip.addEventListener("click", () => {
      aiInput.value = `Create ${name} in my ${builderTarget.value} project using easy PromptLang.`;
      generateAiBtn.click();
    });
    toolLibrary.appendChild(chip);
  });
}

function renderPageOptions() {
  pageSelect.innerHTML = "";
  pages.forEach((p) => {
    const option = document.createElement("option");
    option.value = p;
    option.textContent = p;
    if (p === currentPage) {
      option.selected = true;
    }
    pageSelect.appendChild(option);
  });
}

function pageMatchCommand(pageName) {
  return `#page ${pageName}`;
}

function ensurePageSection(pageName) {
  const lines = codeEditor.value.split("\n");
  if (!lines.some((line) => line.trim() === pageMatchCommand(pageName))) {
    const sep = codeEditor.value.endsWith("\n") || codeEditor.value.length === 0 ? "" : "\n";
    codeEditor.value = `${codeEditor.value}${sep}${pageMatchCommand(pageName)}\n`;
  }
}

function appendCommandForCurrentPage(command) {
  if (!backgroundCodeToggle.checked) {
    return;
  }
  ensurePageSection(currentPage);
  const sep = codeEditor.value.endsWith("\n") || codeEditor.value.length === 0 ? "" : "\n";
  codeEditor.value = `${codeEditor.value}${sep}${command}`;
  updateStats();
  saveDraft();
  maybeAutoRun();
}

function setSelectedNode(node) {
  if (selectedNode) {
    selectedNode.classList.remove("selected-node");
  }
  selectedNode = node;
  if (selectedNode) {
    selectedNode.classList.add("selected-node");
  }
}

function cmFromPx(px) {
  return (px / CM).toFixed(2);
}

function makeNodeDraggable(node) {
  node.addEventListener("click", (event) => {
    event.stopPropagation();
    setSelectedNode(node);
  });
  node.addEventListener("pointerdown", (event) => {
    currentDrag = node;
    const rect = preview.getBoundingClientRect();
    const left = parseFloat(node.style.left || "0");
    const top = parseFloat(node.style.top || "0");
    dragOffset = {
      x: event.clientX - rect.left - left,
      y: event.clientY - rect.top - top
    };
    setSelectedNode(node);
    node.setPointerCapture(event.pointerId);
  });
}

function placeNode(node, xPx, yPx) {
  const rect = preview.getBoundingClientRect();
  const rawLeft = Math.max(4, Math.min(xPx, rect.width - 16));
  const rawTop = Math.max(4, Math.min(yPx, rect.height - 16));
  const left = snapToGrid ? Math.round(rawLeft / 16) * 16 : rawLeft;
  const top = snapToGrid ? Math.round(rawTop / 16) * 16 : rawTop;
  node.classList.add("render-node");
  node.style.left = `${left}px`;
  node.style.top = `${top}px`;
  preview.appendChild(node);
  makeNodeDraggable(node);
  setSelectedNode(node);
  lastNode = node;
  pushHistoryState();
}

function buildVisualTextNode() {
  const text = applyVariables(visualText.value.trim() || "hello");
  const node = document.createElement(visualLink.value.trim() ? "a" : "div");
  node.textContent = text;
  node.style.color = visualColor.value;
  node.style.fontFamily = visualFont.value;
  node.style.fontWeight = "700";
  node.style.fontSize = "30px";
  node.style.textDecoration = "none";
  if (node instanceof HTMLAnchorElement) {
    node.href = visualLink.value.trim();
    node.target = "_blank";
  }
  return node;
}

function addVisualNode(kind) {
  let node;
  if (kind === "text") {
    node = buildVisualTextNode();
  } else if (kind === "box") {
    node = document.createElement("div");
    node.style.width = "190px";
    node.style.height = "120px";
    node.style.borderRadius = "12px";
    node.style.background = visualColor.value;
    node.style.opacity = "0.8";
  } else if (kind === "image") {
    node = document.createElement("img");
    node.src = visualText.value.trim() || "https://placehold.co/420x260/png";
    node.alt = "image";
    node.style.width = "240px";
    node.style.height = "140px";
    node.style.objectFit = "cover";
    node.style.borderRadius = "10px";
  } else {
    node = document.createElement("video");
    node.controls = true;
    node.style.width = "240px";
    node.style.height = "140px";
    node.style.background = "#0f172a";
  }

  placeNode(node, placeCursor.x * CM, placeCursor.y * CM);

  if (kind === "text") {
    const txt = (visualText.value.trim() || "hello").replaceAll('"', "");
    if (visualLink.value.trim()) {
      appendCommandForCurrentPage(`link "${txt}" to "${visualLink.value.trim()}" color ${visualColor.value} at ${cmFromPx(parseFloat(node.style.left))}cm ${cmFromPx(parseFloat(node.style.top))}cm`);
    } else {
      appendCommandForCurrentPage(`text "${txt}" bold color ${visualColor.value} at ${cmFromPx(parseFloat(node.style.left))}cm ${cmFromPx(parseFloat(node.style.top))}cm`);
    }
  } else if (kind === "box") {
    appendCommandForCurrentPage(`box color ${visualColor.value} at ${cmFromPx(parseFloat(node.style.left))}cm ${cmFromPx(parseFloat(node.style.top))}cm size 5cm 3cm`);
  } else if (kind === "image") {
    appendCommandForCurrentPage(`image "${node.src}" at ${cmFromPx(parseFloat(node.style.left))}cm ${cmFromPx(parseFloat(node.style.top))}cm size 6cm 3.5cm`);
  } else {
    appendCommandForCurrentPage(`video "${visualText.value.trim() || "media"}" at ${cmFromPx(parseFloat(node.style.left))}cm ${cmFromPx(parseFloat(node.style.top))}cm`);
  }
}

function getEnabledExtensions() {
  return Array.from(document.querySelectorAll(".ext-toggle"))
    .filter((el) => el.checked)
    .map((el) => el.value);
}

function pushAi(role, message) {
  const msg = document.createElement("div");
  msg.className = `ai-msg ${role}`;
  msg.textContent = message;
  aiChat.appendChild(msg);
  aiChat.scrollTop = aiChat.scrollHeight;
}

function rememberAiEvent(source, detail) {
  const event = {
    ts: new Date().toISOString(),
    source,
    detail: String(detail).slice(0, 700)
  };
  aiSharedMemory.push(event);
  if (aiSharedMemory.length > AI_MEMORY_LIMIT) {
    aiSharedMemory = aiSharedMemory.slice(-AI_MEMORY_LIMIT);
  }
  saveDraft();
}

function buildMemoryContext() {
  if (aiSharedMemory.length === 0) {
    return "No prior memory.";
  }
  return aiSharedMemory.slice(-20).map((m) => `[${m.source}] ${m.detail}`).join("\n");
}

function setEditorSample(mode = modeSelect.value) {
  codeEditor.value = SAMPLES[mode] || SAMPLES.website;
  updateStats();
  saveDraft();
  runProgram();
}

function insertModeTag() {
  const mode = modeSelect.value;
  const tag = `/${mode}`;
  if (!codeEditor.value.includes(tag)) {
    codeEditor.value = `${tag}\n${codeEditor.value}`.trim();
  }
  updateStats();
  saveDraft();
  runProgram();
}

function detectMode(lines) {
  const firstTag = lines.find((line) => line.trim().startsWith("/"));
  if (!firstTag) {
    return modeSelect.value;
  }

  const raw = firstTag.trim().slice(1).toLowerCase();
  if (["website", "frontend", "backend", "game2d", "game3d", "animation"].includes(raw)) {
    return raw;
  }
  return modeSelect.value;
}

function addError(line, message, errors) {
  errors.push({ line, message });
}

function clearPreview() {
  if (activeGameControllerCleanup) {
    activeGameControllerCleanup();
    activeGameControllerCleanup = null;
  }
  preview.innerHTML = "";
  preview.style.background = "white";
  preview.style.color = "#111";
  preview.style.position = "relative";
  preview.style.padding = "0";
  preview.style.fontFamily = "inherit";
  applyPreviewSize();
}

function putNode(node, xCm, yCm) {
  node.classList.add("render-node");
  node.style.left = `${xCm * CM}px`;
  node.style.top = `${yCm * CM}px`;
  preview.appendChild(node);
  lastNode = node;
}

function putAutoNode(node) {
  putNode(node, 2, autoFlowY);
  autoFlowY += 1.35;
}

function renderErrors(errors) {
  errorList.innerHTML = "";
  if (errors.length === 0) {
    const ok = document.createElement("li");
    ok.className = "ok";
    ok.textContent = "No parser errors. Preview generated successfully.";
    errorList.appendChild(ok);
    return;
  }

  errors.forEach((err) => {
    const li = document.createElement("li");
    li.textContent = `Line ${err.line}: ${err.message}`;
    errorList.appendChild(li);
  });
}

function parseTextCommand(line, lineNo, errors) {
  const textMatch = line.match(/^text\s+"([^"]+)"(.*)$/i);
  if (!textMatch) {
    addError(lineNo, "Invalid text syntax. Use: text \"Hello\" ...", errors);
    return;
  }

  const [, rawContent, rawRest] = textMatch;
  const content = applyVariables(rawContent);
  const rest = applyVariables(rawRest);
  const node = document.createElement("div");
  node.textContent = content;

  const xMatch = rest.match(/at\s+(-?\d+(?:\.\d+)?)cm\s+(-?\d+(?:\.\d+)?)cm/i);
  const sizeMatch = rest.match(/size\s+(\d+)/i);
  const colorMatch = rest.match(/color\s+([^\s]+)/i);

  if (/bold/i.test(rest)) {
    node.style.fontWeight = "700";
  }
  if (sizeMatch) {
    node.style.fontSize = `${sizeMatch[1]}px`;
  }
  if (colorMatch) {
    node.style.color = colorMatch[1];
  }

  const x = xMatch ? Number(xMatch[1]) : 1.2;
  const y = xMatch ? Number(xMatch[2]) : 1.2;
  putNode(node, x, y);
}

function parseNaturalTextCommand(line) {
  const m = line.match(/^(.+?)\s+in\s+bold(?:\s+size\s+(\d+))?(?:\s+color\s+([^\s]+))?(?:\s+at\s+(-?\d+(?:\.\d+)?)cm\s+(-?\d+(?:\.\d+)?)cm)?$/i);
  if (!m) {
    return null;
  }
  return {
    text: applyVariables(m[1].trim()),
    size: m[2] ? Number(m[2]) : 34,
    color: m[3] || "#111",
    x: m[4] ? Number(m[4]) : 1.2,
    y: m[5] ? Number(m[5]) : 1.2
  };
}

function parseEasyPromptLine(rawLine) {
  const line = rawLine.trim();

  if (/^make\s+page\s+(color|colour)\s+/i.test(line)) {
    return line.replace(/^make\s+page\s+(color|colour)\s+/i, "page color ");
  }
  if (/^make\s+background\s+/i.test(line)) {
    return line.replace(/^make\s+background\s+/i, "page background ");
  }
  if (/^set\s+background\s+/i.test(line)) {
    return line.replace(/^set\s+background\s+/i, "page background ");
  }
  if (/^set\s+page\s+(color|colour)\s+/i.test(line)) {
    return line.replace(/^set\s+page\s+(color|colour)\s+/i, "page color ");
  }
  return line;
}

function parseEasyAutoText(line) {
  if (/^say\s+/i.test(line)) {
    return { text: line.replace(/^say\s+/i, "").trim(), bold: false, size: 24 };
  }
  if (/^heading\s+/i.test(line)) {
    return { text: line.replace(/^heading\s+/i, "").trim(), bold: true, size: 42 };
  }
  if (/^subtitle\s+/i.test(line)) {
    return { text: line.replace(/^subtitle\s+/i, "").trim(), bold: false, size: 22 };
  }
  return null;
}

function parseSetCommand(line) {
  const kv = line.match(/^set\s+([a-zA-Z_][a-zA-Z0-9_]*)\s+"([^"]*)"$/i);
  if (!kv) {
    return false;
  }
  variables[kv[1]] = kv[2];
  return true;
}

function parseCardCommand(line, lineNo, errors) {
  const match = line.match(/^card\s+"([^"]+)"\s+"([^"]+)"(.*)$/i);
  if (!match) {
    addError(lineNo, "Invalid card syntax. Use: card \"Title\" \"Text\" at 8cm 3cm", errors);
    return;
  }
  const [, title, text, rest] = match;
  const xMatch = rest.match(/at\s+(-?\d+(?:\.\d+)?)cm\s+(-?\d+(?:\.\d+)?)cm/i);
  const x = xMatch ? Number(xMatch[1]) : 8;
  const y = xMatch ? Number(xMatch[2]) : 3;

  const card = document.createElement("div");
  card.className = "render-node";
  card.style.left = `${x * CM}px`;
  card.style.top = `${y * CM}px`;
  card.style.width = `${5.5 * CM}px`;
  card.style.padding = "12px";
  card.style.border = "1px solid rgba(0,0,0,0.16)";
  card.style.borderRadius = "12px";
  card.style.background = "rgba(255,255,255,0.92)";
  card.innerHTML = `<strong>${sanitizeHtml(applyVariables(title))}</strong><p style="margin:8px 0 0; font-size:13px; line-height:1.3;">${sanitizeHtml(applyVariables(text))}</p>`;
  preview.appendChild(card);
  lastNode = card;
}

function parseHeroCommand(line, lineNo, errors, exts) {
  if (!exts.includes("uiKit")) {
    addError(lineNo, "UI Kit extension is disabled for hero command.", errors);
    return;
  }
  const match = line.match(/^hero\s+"([^"]+)"\s+"([^"]+)"$/i);
  if (!match) {
    addError(lineNo, "Invalid hero syntax. Use: hero \"Title\" \"Subtitle\"", errors);
    return;
  }
  const [, title, subtitle] = match;
  const hero = document.createElement("div");
  hero.className = "render-node";
  hero.style.left = `${2 * CM}px`;
  hero.style.top = `${1.7 * CM}px`;
  hero.style.width = `${8.8 * CM}px`;
  hero.innerHTML = `<h1 style="margin:0; font-size:42px; line-height:1.05;">${sanitizeHtml(applyVariables(title))}</h1><p style="margin:8px 0 0; opacity:0.82;">${sanitizeHtml(applyVariables(subtitle))}</p>`;
  preview.appendChild(hero);
  lastNode = hero;
}

function parseBadgeCommand(line, lineNo, errors, exts) {
  if (!exts.includes("uiKit")) {
    addError(lineNo, "UI Kit extension is disabled for badge command.", errors);
    return;
  }
  const match = line.match(/^badge\s+"([^"]+)"(.*)$/i);
  if (!match) {
    addError(lineNo, "Invalid badge syntax. Use: badge \"new\" at 2cm 1cm", errors);
    return;
  }
  const [, text, rest] = match;
  const xMatch = rest.match(/at\s+(-?\d+(?:\.\d+)?)cm\s+(-?\d+(?:\.\d+)?)cm/i);
  const x = xMatch ? Number(xMatch[1]) : 1.5;
  const y = xMatch ? Number(xMatch[2]) : 1.2;
  const node = document.createElement("span");
  node.textContent = applyVariables(text);
  node.style.display = "inline-block";
  node.style.padding = "4px 10px";
  node.style.borderRadius = "999px";
  node.style.fontWeight = "700";
  node.style.background = "#ffd8ad";
  putNode(node, x, y);
}

function parseInputCommand(line, lineNo, errors, exts) {
  if (!exts.includes("forms")) {
    addError(lineNo, "Forms Pack extension is disabled for input command.", errors);
    return;
  }
  const match = line.match(/^input\s+"([^"]+)"(.*)$/i);
  if (!match) {
    addError(lineNo, "Invalid input syntax. Use: input \"Email\" at 2cm 7cm width 7cm", errors);
    return;
  }
  const [, placeholder, rest] = match;
  const xMatch = rest.match(/at\s+(-?\d+(?:\.\d+)?)cm\s+(-?\d+(?:\.\d+)?)cm/i);
  const widthMatch = rest.match(/width\s+(\d+(?:\.\d+)?)cm/i);
  const node = document.createElement("input");
  node.placeholder = applyVariables(placeholder);
  node.style.width = `${(widthMatch ? Number(widthMatch[1]) : 5.8) * CM}px`;
  node.style.padding = "9px 10px";
  node.style.border = "1px solid rgba(0,0,0,0.2)";
  node.style.borderRadius = "8px";
  const x = xMatch ? Number(xMatch[1]) : 1.5;
  const y = xMatch ? Number(xMatch[2]) : 7;
  putNode(node, x, y);
}

function applyParticlesOverlay() {
  const wrap = document.createElement("div");
  wrap.className = "particle-wrap";
  for (let i = 0; i < 26; i += 1) {
    const dot = document.createElement("span");
    dot.className = "particle-dot";
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.animationDelay = `${Math.random() * 4}s`;
    dot.style.animationDuration = `${3.4 + Math.random() * 3}s`;
    wrap.appendChild(dot);
  }
  preview.appendChild(wrap);
}

function parseButtonCommand(line, lineNo, errors) {
  const match = line.match(/^button\s+"([^"]+)"(.*)$/i);
  if (!match) {
    addError(lineNo, "Invalid button syntax. Use: button \"Start\" at 2cm 5cm", errors);
    return;
  }

  const [, label, rest] = match;
  const node = document.createElement("button");
  node.textContent = label;
  node.className = "btn primary render-node";

  const xMatch = rest.match(/at\s+(-?\d+(?:\.\d+)?)cm\s+(-?\d+(?:\.\d+)?)cm/i);
  const x = xMatch ? Number(xMatch[1]) : 1.2;
  const y = xMatch ? Number(xMatch[2]) : 2.5;
  putNode(node, x, y);
}

function parseImageCommand(line, lineNo, errors) {
  const match = line.match(/^image\s+"([^"]+)"(.*)$/i);
  if (!match) {
    addError(lineNo, "Invalid image syntax. Use: image \"url\" at 2cm 2cm size 4cm 3cm", errors);
    return;
  }

  const [, src, rest] = match;
  const node = document.createElement("img");
  node.src = src;
  node.alt = "image";
  node.style.objectFit = "cover";
  node.style.borderRadius = "8px";

  const xMatch = rest.match(/at\s+(-?\d+(?:\.\d+)?)cm\s+(-?\d+(?:\.\d+)?)cm/i);
  const sizeMatch = rest.match(/size\s+(\d+(?:\.\d+)?)cm\s+(\d+(?:\.\d+)?)cm/i);
  if (sizeMatch) {
    node.style.width = `${Number(sizeMatch[1]) * CM}px`;
    node.style.height = `${Number(sizeMatch[2]) * CM}px`;
  } else {
    node.style.width = `${3 * CM}px`;
    node.style.height = `${2 * CM}px`;
  }

  const x = xMatch ? Number(xMatch[1]) : 1;
  const y = xMatch ? Number(xMatch[2]) : 1;
  putNode(node, x, y);
}

function parseBoxCommand(line, lineNo, errors) {
  const colorMatch = line.match(/^box\s+color\s+([^\s]+)(.*)$/i);
  if (!colorMatch) {
    addError(lineNo, "Invalid box syntax. Use: box color #ddd at 3cm 2cm size 5cm 3cm", errors);
    return;
  }
  const [, color, rest] = colorMatch;
  const xMatch = rest.match(/at\s+(-?\d+(?:\.\d+)?)cm\s+(-?\d+(?:\.\d+)?)cm/i);
  const sizeMatch = rest.match(/size\s+(\d+(?:\.\d+)?)cm\s+(\d+(?:\.\d+)?)cm/i);
  const node = document.createElement("div");
  node.style.background = color;
  node.style.borderRadius = "12px";
  node.style.opacity = "0.86";
  node.style.width = `${(sizeMatch ? Number(sizeMatch[1]) : 5) * CM}px`;
  node.style.height = `${(sizeMatch ? Number(sizeMatch[2]) : 3) * CM}px`;
  const x = xMatch ? Number(xMatch[1]) : 2;
  const y = xMatch ? Number(xMatch[2]) : 2;
  putNode(node, x, y);
}

function parseLinkCommand(line, lineNo, errors) {
  const match = line.match(/^link\s+"([^"]+)"\s+to\s+"([^"]+)"(.*)$/i);
  if (!match) {
    addError(lineNo, "Invalid link syntax. Use: link \"Docs\" to \"/docs\" at 2cm 2cm", errors);
    return;
  }
  const [, label, href, rest] = match;
  const xMatch = rest.match(/at\s+(-?\d+(?:\.\d+)?)cm\s+(-?\d+(?:\.\d+)?)cm/i);
  const colorMatch = rest.match(/color\s+([^\s]+)/i);
  const node = document.createElement("a");
  node.textContent = applyVariables(label);
  node.href = applyVariables(href);
  node.target = "_blank";
  node.style.textDecoration = "underline";
  node.style.color = colorMatch ? colorMatch[1] : "#0ea5e9";
  node.style.fontWeight = "700";
  const x = xMatch ? Number(xMatch[1]) : 2;
  const y = xMatch ? Number(xMatch[2]) : 2;
  putNode(node, x, y);
}

function parseWebsiteFrontend(lines, errors, exts) {
  let shouldApplyParticles = false;
  let activePage = "home";
  lines.forEach((raw, idx) => {
    const lineNo = idx + 1;
    const normalized = parseEasyPromptLine(raw.trim());
    const line = applyVariables(normalized);
    if (!line || line.startsWith("/") || line.startsWith("#")) {
      if (line.startsWith("#page ")) {
        activePage = line.replace("#page ", "").trim() || "home";
      }
      return;
    }

    if (activePage !== currentPage) {
      return;
    }

    const easyAuto = parseEasyAutoText(line);
    if (easyAuto) {
      const node = document.createElement("div");
      node.textContent = applyVariables(easyAuto.text);
      node.style.fontWeight = easyAuto.bold ? "700" : "500";
      node.style.fontSize = `${easyAuto.size}px`;
      putAutoNode(node);
      return;
    }

    if (/^add\s+button\s+/i.test(line)) {
      const label = line.replace(/^add\s+button\s+/i, "").trim().replace(/^"|"$/g, "");
      const btn = document.createElement("button");
      btn.textContent = applyVariables(label || "Button");
      btn.className = "btn primary render-node";
      putAutoNode(btn);
      return;
    }

    if (/^set\s+/i.test(line)) {
      if (!parseSetCommand(line)) {
        addError(lineNo, "Use: set name \"value\"", errors);
      }
      return;
    }

    if (/^(title\s+|page\s+title\s+)/i.test(line)) {
      const title = line.replace(/^(title\s+|page\s+title\s+)/i, "").trim().replace(/^"|"$/g, "");
      document.title = applyVariables(title) || "PromptLang Studio";
      return;
    }

    if (/^page\s+(color|colour)\s+/i.test(line)) {
      const color = line.replace(/^page\s+(color|colour)\s+/i, "").trim();
      preview.style.color = color;
      return;
    }

    if (/^page\s+(background|bg)\s+/i.test(line)) {
      const bg = line.replace(/^page\s+(background|bg)\s+/i, "").trim();
      preview.style.background = bg;
      return;
    }

    if (/^text\s+/i.test(line)) {
      parseTextCommand(line, lineNo, errors);
      return;
    }

    if (/^button\s+/i.test(line)) {
      parseButtonCommand(line, lineNo, errors);
      return;
    }

    if (/^image\s+/i.test(line)) {
      parseImageCommand(line, lineNo, errors);
      return;
    }

    if (/^box\s+/i.test(line)) {
      parseBoxCommand(line, lineNo, errors);
      return;
    }

    if (/^link\s+/i.test(line)) {
      parseLinkCommand(line, lineNo, errors);
      return;
    }

    if (/^card\s+/i.test(line)) {
      parseCardCommand(line, lineNo, errors);
      return;
    }

    if (/^hero\s+/i.test(line)) {
      parseHeroCommand(line, lineNo, errors, exts);
      return;
    }

    if (/^badge\s+/i.test(line)) {
      parseBadgeCommand(line, lineNo, errors, exts);
      return;
    }

    if (/^input\s+/i.test(line)) {
      parseInputCommand(line, lineNo, errors, exts);
      return;
    }

    if (/^particles\s+on$/i.test(line)) {
      if (!exts.includes("particles")) {
        addError(lineNo, "Particles FX extension is disabled.", errors);
        return;
      }
      shouldApplyParticles = true;
      return;
    }

    if (/^form\s+login$/i.test(line)) {
      if (!exts.includes("forms")) {
        addError(lineNo, "Forms Pack extension is disabled.", errors);
        return;
      }
      const form = document.createElement("div");
      form.className = "render-node";
      form.style.left = `${1.5 * CM}px`;
      form.style.top = `${7 * CM}px`;
      form.style.display = "grid";
      form.style.gap = "8px";
      form.innerHTML = "<input placeholder='email' /><input type='password' placeholder='password' /><button class='btn primary'>Login</button>";
      preview.appendChild(form);
      lastNode = form;
      return;
    }

    if (/^chart\s+bar\s+/i.test(line)) {
      if (!exts.includes("charts")) {
        addError(lineNo, "Charts Mini extension is disabled.", errors);
        return;
      }
      const valuesRaw = line.replace(/^chart\s+bar\s+/i, "").trim();
      const values = valuesRaw.split(",").map((n) => Number(n.trim())).filter((n) => !Number.isNaN(n));
      if (values.length === 0) {
        addError(lineNo, "chart bar requires numbers: chart bar 10,20,40", errors);
        return;
      }
      const chart = document.createElement("div");
      chart.className = "render-node";
      chart.style.left = `${11 * CM}px`;
      chart.style.top = `${2 * CM}px`;
      chart.style.display = "flex";
      chart.style.alignItems = "flex-end";
      chart.style.gap = "6px";
      chart.style.height = "160px";
      chart.style.padding = "8px";
      chart.style.border = "1px solid rgba(0,0,0,0.2)";
      values.forEach((v) => {
        const bar = document.createElement("div");
        bar.style.width = "24px";
        bar.style.height = `${Math.max(8, v * 2)}px`;
        bar.style.background = "#ff7b00";
        chart.appendChild(bar);
      });
      preview.appendChild(chart);
      lastNode = chart;
      return;
    }

    if (/^animate\s+pulse\s+last/i.test(line)) {
      if (!lastNode) {
        addError(lineNo, "No last node available to animate.", errors);
        return;
      }
      lastNode.classList.add("anim-pulse");
      const durationMatch = line.match(/duration\s+([\d.]+)s/i);
      if (durationMatch) {
        lastNode.style.animationDuration = `${durationMatch[1]}s`;
      }
      return;
    }

    if (/^animate\s+shake\s+last/i.test(line)) {
      if (!lastNode) {
        addError(lineNo, "No last node available to animate.", errors);
        return;
      }
      lastNode.classList.add("anim-shake");
      const durationMatch = line.match(/duration\s+([\d.]+)s/i);
      if (durationMatch) {
        lastNode.style.animationDuration = `${durationMatch[1]}s`;
      }
      return;
    }

    if (/^animate\s+spin\s+last/i.test(line)) {
      if (!lastNode) {
        addError(lineNo, "No last node available to animate.", errors);
        return;
      }
      lastNode.classList.add("anim-spin");
      const durationMatch = line.match(/duration\s+([\d.]+)s/i);
      if (durationMatch) {
        lastNode.style.animationDuration = `${durationMatch[1]}s`;
      }
      return;
    }

    if (/^animate\s+float\s+last/i.test(line)) {
      if (!lastNode) {
        addError(lineNo, "No last node available to animate.", errors);
        return;
      }
      lastNode.classList.add("anim-float");
      const durationMatch = line.match(/duration\s+([\d.]+)s/i);
      if (durationMatch) {
        lastNode.style.animationDuration = `${durationMatch[1]}s`;
      }
      return;
    }

    if (/^animate\s+neon\s+last/i.test(line)) {
      if (!lastNode) {
        addError(lineNo, "No last node available to animate.", errors);
        return;
      }
      lastNode.classList.add("anim-neon");
      return;
    }

    const natural = parseNaturalTextCommand(line);
    if (natural) {
      const node = document.createElement("div");
      node.textContent = natural.text;
      node.style.fontWeight = "700";
      node.style.fontSize = `${natural.size}px`;
      node.style.color = natural.color;
      putNode(node, natural.x, natural.y);
      return;
    }

    addError(lineNo, `Unknown command: ${line}`, errors);
  });

  if (shouldApplyParticles) {
    applyParticlesOverlay();
  }
}

function parseBackend(lines, errors, exts) {
  preview.style.padding = "0.8rem";
  preview.style.fontFamily = "JetBrains Mono, monospace";
  const title = document.createElement("h3");
  title.textContent = "Mock Backend Output";
  preview.appendChild(title);

  lines.forEach((raw, idx) => {
    const lineNo = idx + 1;
    const line = applyVariables(raw.trim());
    if (!line || line.startsWith("/") || line.startsWith("#")) {
      return;
    }

    const apiMatch = line.match(/^api\s+(GET|POST|PUT|DELETE)\s+(\S+)\s+returns\s+(.+)$/i);
    if (!apiMatch) {
      addError(lineNo, "Use: api GET /path returns {...json...}", errors);
      return;
    }

    if (!exts.includes("apiMock")) {
      addError(lineNo, "API Mocker extension is disabled.", errors);
      return;
    }

    const [, method, route, payload] = apiMatch;
    const body = payload.trim();
    if ((body.startsWith("{") || body.startsWith("[")) && !isValidJson(body)) {
      addError(lineNo, "Backend returns payload is not valid JSON.", errors);
      return;
    }
    const item = document.createElement("pre");
    item.textContent = `${method.toUpperCase()} ${route}\n=> ${payload}`;
    preview.appendChild(item);
  });
}

function isValidJson(raw) {
  try {
    JSON.parse(raw);
    return true;
  } catch (error) {
    return false;
  }
}

function shouldUseRealAi() {
  return realAiToggle.checked && aiProvider.value !== "local";
}

function getAiConfig(overrideProvider = null) {
  ensureModelDefault();
  const provider = overrideProvider || aiProvider.value;
  return {
    provider,
    model: aiModel.value.trim() || AI_DEFAULT_MODELS[provider] || "",
    apiKey: aiKey.value.trim()
  };
}

async function callRealAiWithConfig(cfg, task, userInput, contextText, memoryContext) {
  if (!cfg.apiKey) {
    throw new Error("Missing API key. Add your key in AI config.");
  }

  const system = `You are an expert PromptLang assistant.\nTask: ${task}.\nIf task is generate, output only PromptLang code.\nPrefer simple commands for beginners.\nDo not wrap output in markdown.\nUse this shared memory of prior actions and mistakes:\n${memoryContext}`;
  const user = `User request: ${userInput}\n\nCurrent editor context:\n${contextText}\n\nWorker provider: ${cfg.provider}`;

  if (["openai", "groq", "xai", "deepseek"].includes(cfg.provider)) {
    const urlMap = {
      openai: "https://api.openai.com/v1/chat/completions",
      groq: "https://api.groq.com/openai/v1/chat/completions",
      xai: "https://api.x.ai/v1/chat/completions",
      deepseek: "https://api.deepseek.com/chat/completions"
    };
    const url = urlMap[cfg.provider];
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${cfg.apiKey}`
      },
      body: JSON.stringify({
        model: cfg.model || AI_DEFAULT_MODELS[cfg.provider],
        temperature: 0.3,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user }
        ]
      })
    });

    if (!response.ok) {
      const errTxt = await response.text();
      throw new Error(`${cfg.provider} error: ${response.status} ${errTxt.slice(0, 240)}`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content?.trim() || "";
  }

  if (cfg.provider === "claude") {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": cfg.apiKey,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: cfg.model || AI_DEFAULT_MODELS.claude,
        max_tokens: 1600,
        temperature: 0.3,
        system,
        messages: [{ role: "user", content: user }]
      })
    });

    if (!response.ok) {
      const errTxt = await response.text();
      throw new Error(`claude error: ${response.status} ${errTxt.slice(0, 240)}`);
    }

    const data = await response.json();
    const parts = data.content || [];
    const textPart = parts.find((p) => p.type === "text");
    return textPart?.text?.trim() || "";
  }

  if (cfg.provider === "gemini") {
    const model = cfg.model || AI_DEFAULT_MODELS.gemini;
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(cfg.apiKey)}`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: `${system}\n\n${user}` }]
          }
        ],
        generationConfig: {
          temperature: 0.3
        }
      })
    });

    if (!response.ok) {
      const errTxt = await response.text();
      throw new Error(`gemini error: ${response.status} ${errTxt.slice(0, 240)}`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
  }

  throw new Error("Unsupported AI provider.");
}

async function callRealAi(task, userInput, contextText) {
  const cfg = getAiConfig();
  const memoryContext = buildMemoryContext();
  return callRealAiWithConfig(cfg, task, userInput, contextText, memoryContext);
}

async function callSwarmAi(task, userInput, contextText) {
  const memoryContext = buildMemoryContext();
  const preferred = SWARM_PROVIDER_ORDER.filter((p) => p !== "local");
  const topProviders = preferred.slice(0, 4);
  const results = await Promise.all(topProviders.map(async (provider) => {
    try {
      const cfg = getAiConfig(provider);
      const text = await callRealAiWithConfig(cfg, task, userInput, contextText, memoryContext);
      return { provider, text };
    } catch (error) {
      return { provider, text: "", error: error.message };
    }
  }));

  const successful = results.filter((r) => r.text && r.text.trim());
  if (successful.length === 0) {
    const failures = results.map((r) => `${r.provider}: ${r.error || "no output"}`).join(" | ");
    throw new Error(`All swarm providers failed: ${failures}`);
  }

  const merged = successful
    .map((r, idx) => `# ${r.provider} contribution ${idx + 1}\n${r.text}`)
    .join("\n\n");
  rememberAiEvent("swarm", `Merged ${successful.length} provider outputs for task ${task}`);
  return merged;
}

async function askAi(task, userInput) {
  if (!shouldUseRealAi()) {
    if (task === "teach") {
      return teachResponse(userInput);
    }
    if (task === "debug") {
      return buildDebugAdvice();
    }
    return generateFromPrompt(userInput);
  }

  const context = codeEditor.value.slice(0, 7000);
  if (aiProvider.value === "swarm") {
    return callSwarmAi(task, userInput, context);
  }
  return callRealAi(task, userInput, context);
}

function appendApiCommand() {
  const method = apiMethod.value.trim();
  const route = apiRoute.value.trim() || "/route";
  const payload = apiPayload.value.trim() || "{\"ok\":true}";
  const key = apiKeyInput.value.trim();
  appendCommandForCurrentPage(`/backend`);
  appendCommandForCurrentPage(`api ${method} ${route} returns ${payload}`);
  if (key) {
    appendCommandForCurrentPage(`# apiKey ${key}`);
  }
  modeSelect.value = "backend";
  modeBadge.textContent = "backend";
  runProgram();
}

async function analyzeUploadedProject() {
  const file = projectUpload.files?.[0];
  if (!file) {
    uploadStatus.textContent = "Please upload a zip/doc/text/code file first.";
    return;
  }

  uploadStatus.textContent = "Analyzing upload...";
  let extracted = "";
  try {
    if (file.name.toLowerCase().endsWith(".zip") && typeof JSZip !== "undefined") {
      const arrayBuffer = await file.arrayBuffer();
      const zip = await JSZip.loadAsync(arrayBuffer);
      const textFiles = Object.values(zip.files)
        .filter((f) => !f.dir && /(\.js|\.ts|\.html|\.css|\.json|\.md|\.txt)$/i.test(f.name))
        .slice(0, 8);
      for (const f of textFiles) {
        const t = await f.async("string");
        extracted += `\n--- ${f.name} ---\n${t.slice(0, 2200)}\n`;
      }
    } else {
      extracted = await file.text();
    }
  } catch (error) {
    uploadStatus.textContent = `Upload read error: ${error.message}`;
    return;
  }

  const summaryPrompt = `You are upgrading an existing ${builderTarget.value} app. Analyze this code/docs and output PromptLang commands to modernize UI, add backend APIs, and improve UX. Output only PromptLang.\n\n${extracted.slice(0, 14000)}`;

  if (shouldUseRealAi()) {
    try {
      const plan = await askAi("generate", summaryPrompt);
      codeEditor.value = plan || codeEditor.value;
      modeSelect.value = builderTarget.value === "backend" ? "backend" : "website";
      runProgram();
      uploadStatus.textContent = "Upload analyzed. Upgrade plan inserted into code.";
      return;
    } catch (error) {
      uploadStatus.textContent = `AI analyze failed: ${error.message}. Used local fallback.`;
    }
  }

  const fallback = `/website\n# imported: ${file.name}\nheading Modernized App\nsubtitle based on uploaded project analysis\nadd button Upgrade\ncard "Refactor" "Clean structure and UI" at 9cm 3cm\ncard "Performance" "Optimize assets and scripts" at 9cm 6cm\n\n/backend\napi GET /health returns {\"ok\":true}`;
  codeEditor.value = fallback;
  runProgram();
  uploadStatus.textContent = "Upload analyzed with local fallback plan.";
}

function addTrainingPair() {
  const instruction = trainInstruction.value.trim();
  const output = trainOutput.value.trim();
  if (!instruction || !output) {
    return;
  }
  trainingPairs.push({ instruction, output });
  trainInstruction.value = "";
  trainOutput.value = "";
  trainCount.textContent = `${trainingPairs.length} training pairs`;
}

function exportTrainingJsonl() {
  if (trainingPairs.length === 0) {
    return;
  }
  const jsonl = trainingPairs
    .map((p) => JSON.stringify({ messages: [{ role: "user", content: p.instruction }, { role: "assistant", content: p.output }] }))
    .join("\n");
  const blob = new Blob([jsonl], { type: "application/jsonl" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "promptlang-train.jsonl";
  a.click();
  URL.revokeObjectURL(url);
}

function parse2D(lines, errors) {
  const canvas = document.createElement("div");
  canvas.style.position = "relative";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.minHeight = "260px";
  canvas.style.background = "#111";
  preview.appendChild(canvas);
  const entities = {};
  let gravity = 0;

  lines.forEach((raw, idx) => {
    const lineNo = idx + 1;
    const line = applyVariables(raw.trim());
    if (!line || line.startsWith("/") || line.startsWith("#")) {
      return;
    }

    if (/^scene\s+color\s+/i.test(line)) {
      canvas.style.background = line.replace(/^scene\s+color\s+/i, "").trim();
      return;
    }

    const shapeMatch = line.match(/^(player|enemy)\s+(square|circle)\s+color\s+([^\s]+)\s+at\s+(\d+)\s+(\d+)$/i);
    if (shapeMatch) {
      const [, role, shape, color, x, y] = shapeMatch;
      const node = document.createElement("div");
      node.title = role;
      node.style.position = "absolute";
      node.style.left = `${x}px`;
      node.style.top = `${y}px`;
      node.style.width = "34px";
      node.style.height = "34px";
      node.style.background = color;
      node.style.borderRadius = shape.toLowerCase() === "circle" ? "50%" : "4px";
      node.dataset.role = role.toLowerCase();
      canvas.appendChild(node);
      entities[role.toLowerCase()] = node;
      if (gravity > 0) {
        node.style.transition = `top ${Math.max(0.25, 2 / gravity)}s ease-out`;
        node.style.top = `${Math.min(220, Number(y) + gravity * 2)}px`;
      }
      return;
    }

    const moveMatch = line.match(/^(player|enemy)\s+move\s+(left|right|up|down)\s+speed\s+(\d+(?:\.\d+)?)$/i);
    if (moveMatch) {
      const [, role, direction, speedRaw] = moveMatch;
      const node = entities[role.toLowerCase()];
      if (!node) {
        addError(lineNo, `${role} entity not found for move command.`, errors);
        return;
      }
      const speed = Number(speedRaw);
      const base = Math.max(0.2, 8 / Math.max(1, speed));
      node.style.transition = `transform ${base}s linear`;
      if (direction.toLowerCase() === "left") node.style.transform = "translateX(-120px)";
      if (direction.toLowerCase() === "right") node.style.transform = "translateX(120px)";
      if (direction.toLowerCase() === "up") node.style.transform = "translateY(-90px)";
      if (direction.toLowerCase() === "down") node.style.transform = "translateY(90px)";
      return;
    }

    const gravityMatch = line.match(/^physics\s+gravity\s+(\d+(?:\.\d+)?)$/i);
    if (gravityMatch) {
      gravity = Number(gravityMatch[1]);
      return;
    }

    const glowMatch = line.match(/^fx\s+glow\s+(player|enemy)\s+color\s+([^\s]+)$/i);
    if (glowMatch) {
      const [, role, color] = glowMatch;
      const node = entities[role.toLowerCase()];
      if (!node) {
        addError(lineNo, `${role} entity not found for glow command.`, errors);
        return;
      }
      node.style.boxShadow = `0 0 16px ${color}, 0 0 32px ${color}`;
      return;
    }

    const cameraMatch = line.match(/^camera\s+shake\s+intensity\s+(\d+)$/i);
    if (cameraMatch) {
      const intensity = Math.max(1, Number(cameraMatch[1]));
      canvas.classList.add("scene-shake");
      canvas.style.animationDuration = `${Math.max(0.15, 1 / intensity)}s`;
      return;
    }

    if (/^vfx\s+explosion\s+at\s+(\d+)\s+(\d+)$/i.test(line)) {
      const m = line.match(/^vfx\s+explosion\s+at\s+(\d+)\s+(\d+)$/i);
      const x = Number(m?.[1] || 120);
      const y = Number(m?.[2] || 120);
      const fx = document.createElement("div");
      fx.style.position = "absolute";
      fx.style.left = `${x}px`;
      fx.style.top = `${y}px`;
      fx.style.width = "18px";
      fx.style.height = "18px";
      fx.style.borderRadius = "50%";
      fx.style.background = "radial-gradient(circle,#fde047,#f97316,#ef4444)";
      fx.classList.add("anim-pulse");
      canvas.appendChild(fx);
      return;
    }

    const textMatch = line.match(/^text\s+"([^"]+)"\s+color\s+([^\s]+)\s+at\s+(\d+)\s+(\d+)$/i);
    if (textMatch) {
      const [, content, color, x, y] = textMatch;
      const t = document.createElement("div");
      t.style.position = "absolute";
      t.style.left = `${x}px`;
      t.style.top = `${y}px`;
      t.style.color = color;
      t.textContent = content;
      canvas.appendChild(t);
      return;
    }

    addError(lineNo, `Unknown 2D command: ${line}`, errors);
  });
}

function parse3D(lines, errors) {
  const scene = document.createElement("div");
  scene.style.position = "relative";
  scene.style.width = "100%";
  scene.style.height = "100%";
  scene.style.minHeight = "260px";
  scene.style.background = "radial-gradient(circle at 50% 35%, #1f2937, #0b1020)";
  scene.style.perspective = "500px";
  preview.appendChild(scene);
  const objects = [];

  lines.forEach((raw, idx) => {
    const lineNo = idx + 1;
    const line = applyVariables(raw.trim());
    if (!line || line.startsWith("/") || line.startsWith("#")) {
      return;
    }

    if (/^scene\s+color\s+/i.test(line)) {
      const color = line.replace(/^scene\s+color\s+/i, "").trim();
      scene.style.background = color;
      return;
    }

    const objectMatch = line.match(/^object\s+(cube|sphere)\s+color\s+([^\s]+)\s+at\s+(\d+)\s+(\d+)\s+size\s+(\d+)$/i);
    if (objectMatch) {
      const [, kind, color, x, y, size] = objectMatch;
      const node = document.createElement("div");
      node.style.position = "absolute";
      node.style.left = `${x}px`;
      node.style.top = `${y}px`;
      node.style.width = `${size}px`;
      node.style.height = `${size}px`;
      node.style.background = color;
      node.style.transform = "rotateX(22deg) rotateY(-28deg)";
      node.style.boxShadow = "0 8px 16px rgba(0,0,0,0.24)";
      if (kind.toLowerCase() === "sphere") {
        node.style.borderRadius = "50%";
      }
      scene.appendChild(node);
      objects.push(node);
      lastNode = node;
      return;
    }

    const moveMatch = line.match(/^object\s+move\s+(left|right|up|down|forward|back)\s+speed\s+(\d+(?:\.\d+)?)$/i);
    if (moveMatch) {
      if (!lastNode) {
        addError(lineNo, "No object available for move command.", errors);
        return;
      }
      const [, dir, speedRaw] = moveMatch;
      const speed = Number(speedRaw);
      lastNode.style.transition = `transform ${Math.max(0.2, 7 / Math.max(1, speed))}s ease`;
      if (dir === "left") lastNode.style.transform = "translateX(-90px) rotateX(22deg) rotateY(-28deg)";
      if (dir === "right") lastNode.style.transform = "translateX(90px) rotateX(22deg) rotateY(-28deg)";
      if (dir === "up") lastNode.style.transform = "translateY(-70px) rotateX(22deg) rotateY(-28deg)";
      if (dir === "down") lastNode.style.transform = "translateY(70px) rotateX(22deg) rotateY(-28deg)";
      if (dir === "forward") lastNode.style.transform = "translateZ(80px) rotateX(22deg) rotateY(-28deg)";
      if (dir === "back") lastNode.style.transform = "translateZ(-80px) rotateX(22deg) rotateY(-28deg)";
      return;
    }

    const cameraRotate = line.match(/^camera\s+rotate\s+speed\s+(\d+(?:\.\d+)?)$/i);
    if (cameraRotate) {
      const speed = Number(cameraRotate[1]);
      scene.style.animation = `spin ${Math.max(3, 24 / Math.max(1, speed))}s linear infinite`;
      return;
    }

    const bloom = line.match(/^post\s+bloom\s+intensity\s+(\d+(?:\.\d+)?)$/i);
    if (bloom) {
      const intensity = Number(bloom[1]);
      scene.style.filter = `drop-shadow(0 0 ${Math.max(8, intensity * 8)}px rgba(56,189,248,0.45))`;
      return;
    }

    const light = line.match(/^light\s+color\s+([^\s]+)\s+intensity\s+(\d+(?:\.\d+)?)$/i);
    if (light) {
      const [, color, intensityRaw] = light;
      const intensity = Number(intensityRaw);
      objects.forEach((obj) => {
        obj.style.boxShadow = `0 0 ${Math.max(8, intensity * 8)}px ${color}`;
      });
      return;
    }

    const textMatch = line.match(/^text\s+"([^"]+)"\s+color\s+([^\s]+)\s+at\s+(\d+)\s+(\d+)$/i);
    if (textMatch) {
      const [, content, color, x, y] = textMatch;
      const t = document.createElement("div");
      t.style.position = "absolute";
      t.style.left = `${x}px`;
      t.style.top = `${y}px`;
      t.style.color = color;
      t.style.fontWeight = "700";
      t.textContent = content;
      scene.appendChild(t);
      return;
    }

    addError(lineNo, `Unknown 3D command: ${line}`, errors);
  });
}

function parseAnimation(lines, errors) {
  parseWebsiteFrontend(lines, errors, getEnabledExtensions());
  lines.forEach((raw) => {
    const line = applyVariables(raw.trim());
    if (/^timeline\s+cinematic$/i.test(line)) {
      preview.style.filter = "saturate(1.15) contrast(1.08)";
    }
    if (/^camera\s+shake\s+intensity\s+(\d+)$/i.test(line)) {
      const m = line.match(/^camera\s+shake\s+intensity\s+(\d+)$/i);
      const intensity = Math.max(1, Number(m?.[1] || 4));
      preview.classList.add("scene-shake");
      preview.style.animationDuration = `${Math.max(0.12, 1 / intensity)}s`;
    }
    if (/^fx\s+bloom\s+intensity\s+(\d+(?:\.\d+)?)$/i.test(line)) {
      const m = line.match(/^fx\s+bloom\s+intensity\s+(\d+(?:\.\d+)?)$/i);
      const intensity = Number(m?.[1] || 2);
      preview.style.filter = `drop-shadow(0 0 ${Math.max(8, intensity * 8)}px rgba(125,211,252,0.7))`;
    }
  });
  if (!lastNode) {
    addError(1, "Add a node first with text/button/image before animate command.", errors);
  }
}

function runProgram() {
  clearPreview();
  const code = codeEditor.value;
  const lines = code.split("\n");
  const errors = [];
  lastNode = null;
  variables = {};
  autoFlowY = 1.8;

  const mode = detectMode(lines);
  modeBadge.textContent = mode;

  switch (mode) {
    case "website":
    case "frontend":
      parseWebsiteFrontend(lines, errors, getEnabledExtensions());
      break;
    case "backend":
      parseBackend(lines, errors, getEnabledExtensions());
      break;
    case "game2d":
      parse2D(lines, errors);
      break;
    case "game3d":
      parse3D(lines, errors);
      break;
    case "animation":
      parseAnimation(lines, errors);
      break;
    default:
      addError(1, `Mode ${mode} is not recognized.`, errors);
      break;
  }

  renderErrors(errors);
  updateStats();
  updateTranspileCache();
  saveDraft();
}

function teachResponse(input) {
  const q = input.toLowerCase();
  if (!q.trim()) {
    return HELP.intro;
  }
  if (q.includes("text") || q.includes("bold")) {
    return "Use: text \"Hello\" bold size 40 color #222 at 2cm 3cm. You can also write: hello in bold size 40 color red at 2cm 3cm";
  }
  if (q.includes("backend") || q.includes("api")) {
    return "Backend format: api GET /users returns [{\"id\":1}] and enable API Mocker extension. JSON payloads are now validated.";
  }
  if (q.includes("2d") || q.includes("game")) {
    return "2D game: player square color cyan at 50 100 and enemy circle color red at 200 90.";
  }
  if (q.includes("3d")) {
    return "3D mode supports simple object command: object cube color #22d3ee at 60 70 size 60.";
  }
  if (q.includes("learn") || q.includes("teach") || q.includes("start")) {
    return HELP.rules.join("\n");
  }
  if (q.includes("variable") || q.includes("set")) {
    return "Create variables: set title \"My App\" then use text \"$title\" bold at 2cm 2cm.";
  }
  if (q.includes("hero") || q.includes("badge") || q.includes("input")) {
    return "Use UI commands: hero \"Title\" \"Subtitle\", badge \"new\" at 2cm 1cm, input \"Email\" at 2cm 7cm width 7cm.";
  }
  return "Try asking: teach text command, create login page, debug my code, or explain backend syntax.";
}

function generateFromPrompt(prompt) {
  const q = prompt.toLowerCase();
  if (q.includes("backend") || q.includes("api")) {
    return `/backend\napi GET /products returns [{"id":1,"name":"Book"}]\napi POST /orders returns {"ok":true}`;
  }

  if (q.includes("2d")) {
    return `/game2d\nscene color #0d1321\nplayer square color #5bc0eb at 70 120\nenemy circle color #f25f5c at 220 90\ntext "Score: 0" color #ffffff at 12 12`;
  }

  if (q.includes("3d")) {
    return `/game3d\nscene color #0b1020\nobject cube color #22d3ee at 60 70 size 60\nobject sphere color #f472b6 at 180 130 size 44\ntext "Space Demo" color #f8fafc at 12 18`;
  }

  if (q.includes("animation")) {
    return `/animation\npage background #fef3c7\ntext "Loading" bold size 46 color #78350f at 3cm 3cm\nanimate pulse last duration 1.1s`;
  }

  if (q.includes("portfolio") || q.includes("landing")) {
    return `/website\nset name "Creator"\npage background #f8fafc\npage colour #0f172a\ntitle "$name Portfolio"\nhero "Hi, I am $name" "I build games and websites"\nbadge "v3" at 2cm 1.2cm\nbutton "View Work" at 2cm 6cm\ninput "Your email" at 2cm 7cm width 7cm\ncard "Fast" "Prompt-style coding" at 10cm 3.5cm\ncard "Flexible" "Frontend, backend, games" at 10cm 7.2cm\nparticles on`;
  }

  return `/website\npage background #f1faee\npage color #1d3557\ntext "${prompt || "My New Website"}" bold size 42 color #e63946 at 2cm 2cm\nbutton "Get Started" at 2cm 5cm\nform login\nchart bar 12,18,33`;
}

function buildDebugAdvice() {
  const items = Array.from(errorList.querySelectorAll("li")).map((el) => el.textContent || "");
  if (items.length === 0 || items[0].includes("No parser errors")) {
    return "No current errors. Your code is valid for this prototype parser.";
  }

  const hints = items.map((msg) => {
    if (msg.includes("Unknown command")) {
      return "Unknown command: check spelling or use a supported command from the quick reference.";
    }
    if (msg.includes("Forms Pack extension")) {
      return "Enable Forms Pack extension to use form login.";
    }
    if (msg.includes("Charts Mini extension")) {
      return "Enable Charts Mini extension to render chart commands.";
    }
    if (msg.includes("Use:")) {
      return `Syntax hint: ${msg.split(":").slice(1).join(":").trim()}`;
    }
    return `Check: ${msg}`;
  });

  return hints.join("\n");
}

runBtn.addEventListener("click", runProgram);
formatBtn.addEventListener("click", () => {
  codeEditor.value = formatProgram(codeEditor.value);
  updateStats();
  saveDraft();
  maybeAutoRun();
});
downloadBtn.addEventListener("click", () => {
  exportProjectZip().catch((error) => {
    pushAi("bot", `Download export failed: ${error.message}`);
  });
});
if (exportZipBtn) {
  exportZipBtn.addEventListener("click", () => {
    exportProjectZip().catch((error) => {
      pushAi("bot", `ZIP export failed: ${error.message}`);
    });
  });
}
if (importFilesBtn && importFilesInput) {
  importFilesBtn.addEventListener("click", () => importFilesInput.click());
  importFilesInput.addEventListener("change", () => {
    importFilesFromPicker().catch((error) => {
      pushAi("bot", `Import failed: ${error.message}`);
    });
  });
}
if (sharePreviewBtn) {
  sharePreviewBtn.addEventListener("click", () => {
    createSharePreviewLink().catch((error) => {
      pushAi("bot", `Share link failed: ${error.message}`);
    });
  });
}
developPlusBtn.addEventListener("click", () => {
  setDevelopMode(!developMode);
});
previewSize.addEventListener("change", () => {
  applyPreviewSize();
  saveDraft();
});
aiProvider.addEventListener("change", () => {
  ensureModelDefault();
  updateAiBadge();
  saveDraft();
});
aiModel.addEventListener("input", saveDraft);
aiKey.addEventListener("input", saveDraft);
realAiToggle.addEventListener("change", () => {
  updateAiBadge();
  saveDraft();
});
modeSelect.addEventListener("change", () => {
  modeBadge.textContent = modeSelect.value;
  builderTarget.value = modeSelect.value;
  saveDraft();
  if (!codeEditor.value.trim()) {
    setEditorSample(modeSelect.value);
  }
});
builderTarget.addEventListener("change", () => {
  modeSelect.value = builderTarget.value === "fullstack" ? "website" : builderTarget.value;
  modeBadge.textContent = modeSelect.value;
  saveDraft();
});
insertModeBtn.addEventListener("click", insertModeTag);
insertSampleBtn.addEventListener("click", () => setEditorSample(modeSelect.value));
autoRunToggle.addEventListener("change", () => {
  saveDraft();
  maybeAutoRun();
});
toggleDocsBtn.addEventListener("click", () => {
  docsPanel.classList.toggle("show");
  extensionList.classList.toggle("hide");
  toggleDocsBtn.textContent = docsPanel.classList.contains("show") ? "Hide Docs" : "Show Docs";
  saveDraft();
});
clearErrorsBtn.addEventListener("click", () => {
  errorList.innerHTML = "";
});
document.querySelectorAll(".ext-toggle").forEach((el) => {
  el.addEventListener("change", runProgram);
});

snippetBar.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement) || !target.classList.contains("snippet-btn")) {
    return;
  }
  const snippet = target.dataset.snippet || "";
  const sep = codeEditor.value.endsWith("\n") || codeEditor.value.length === 0 ? "" : "\n";
  codeEditor.value = `${codeEditor.value}${sep}${snippet}`;
  updateStats();
  saveDraft();
  maybeAutoRun();
  codeEditor.focus();
});

preview.addEventListener("click", (event) => {
  if (!developMode) {
    return;
  }
  if (event.target === preview) {
    setSelectedNode(null);
  }
  const rect = preview.getBoundingClientRect();
  placeCursor = {
    x: (event.clientX - rect.left) / CM,
    y: (event.clientY - rect.top) / CM
  };
});

preview.addEventListener("pointermove", (event) => {
  if (!currentDrag) {
    return;
  }
  const rect = preview.getBoundingClientRect();
  const xRaw = Math.max(0, event.clientX - rect.left - dragOffset.x);
  const yRaw = Math.max(0, event.clientY - rect.top - dragOffset.y);
  const x = snapToGrid ? Math.round(xRaw / 16) * 16 : xRaw;
  const y = snapToGrid ? Math.round(yRaw / 16) * 16 : yRaw;
  currentDrag.style.left = `${x}px`;
  currentDrag.style.top = `${y}px`;
});

preview.addEventListener("pointerup", () => {
  if (!currentDrag) {
    return;
  }
  currentDrag = null;
  pushHistoryState();
});

addTextBtn.addEventListener("click", () => addVisualNode("text"));
addBoxBtn.addEventListener("click", () => addVisualNode("box"));
addImageBtn.addEventListener("click", () => addVisualNode("image"));
addMediaBtn.addEventListener("click", () => addVisualNode("media"));
undoBtn.addEventListener("click", undoHistory);
redoBtn.addEventListener("click", redoHistory);

templateLandingBtn.addEventListener("click", () => applyTemplate("landing"));
templateDashboardBtn.addEventListener("click", () => applyTemplate("dashboard"));
templateEcommerceBtn.addEventListener("click", () => applyTemplate("ecommerce"));
templateSaasBtn.addEventListener("click", () => applyTemplate("saas"));

alignLeftBtn.addEventListener("click", () => alignSelected("left"));
alignCenterBtn.addEventListener("click", () => alignSelected("center"));
alignRightBtn.addEventListener("click", () => alignSelected("right"));
alignTopBtn.addEventListener("click", () => alignSelected("top"));
alignMiddleBtn.addEventListener("click", () => alignSelected("middle"));
alignBottomBtn.addEventListener("click", () => alignSelected("bottom"));
bringFrontBtn.addEventListener("click", () => reorderSelectedNode("front"));
sendBackBtn.addEventListener("click", () => reorderSelectedNode("back"));
duplicateNodeBtn.addEventListener("click", duplicateSelectedNode);
deleteNodeBtn.addEventListener("click", deleteSelectedNode);
exportPageHtmlBtn.addEventListener("click", exportCurrentPageHtml);

snapGridToggle.addEventListener("change", () => {
  snapToGrid = snapGridToggle.checked;
  saveDraft();
});
showGridToggle.addEventListener("change", () => {
  preview.classList.toggle("grid-enabled", showGridToggle.checked);
  saveDraft();
});

createPageBtn.addEventListener("click", () => {
  const name = newPageName.value.trim().toLowerCase().replace(/\s+/g, "-");
  if (!name || pages.includes(name)) {
    return;
  }
  pages.push(name);
  currentPage = name;
  renderPageOptions();
  ensurePageSection(name);
  saveDraft();
  runProgram();
});

pageSelect.addEventListener("change", () => {
  currentPage = pageSelect.value;
  saveDraft();
  runProgram();
});

addApiBtn.addEventListener("click", appendApiCommand);
analyzeUploadBtn.addEventListener("click", analyzeUploadedProject);
addTrainPairBtn.addEventListener("click", addTrainingPair);
exportTrainBtn.addEventListener("click", exportTrainingJsonl);
toolSearch.addEventListener("input", () => {
  renderToolLibraryList(toolSearch.value);
});

if (assetCategory) {
  assetCategory.addEventListener("change", () => {
    assetPage = 1;
    renderAssetGallery();
  });
}
if (assetSource) {
  assetSource.addEventListener("change", () => {
    assetPage = 1;
    saveDraft();
    renderAssetGallery();
  });
}
if (assetSearch) {
  assetSearch.addEventListener("input", () => {
    assetPage = 1;
    renderAssetGallery();
  });
}
if (loadIconsPackBtn) {
  loadIconsPackBtn.addEventListener("click", () => {
    const added = loadRealAssetPack("icon");
    pushAi("bot", `Loaded icon pack. Added ${added} assets.`);
    renderAssetGallery();
  });
}
if (loadTemplatePackBtn) {
  loadTemplatePackBtn.addEventListener("click", () => {
    const added = loadRealAssetPack("template");
    pushAi("bot", `Loaded template pack. Added ${added} assets.`);
    renderAssetGallery();
  });
}
if (loadIllustrationPackBtn) {
  loadIllustrationPackBtn.addEventListener("click", () => {
    const added = loadRealAssetPack("illustration");
    pushAi("bot", `Loaded illustration pack. Added ${added} assets.`);
    renderAssetGallery();
  });
}
if (loadAllPacksBtn) {
  loadAllPacksBtn.addEventListener("click", () => {
    const added = loadRealAssetPack("all");
    pushAi("bot", `Loaded all real packs. Added ${added} assets.`);
    renderAssetGallery();
  });
}
if (addInternetAssetBtn) {
  addInternetAssetBtn.addEventListener("click", addInternetAssetFromUrl);
}
if (generateCustomAssetBtn) {
  generateCustomAssetBtn.addEventListener("click", () => {
    generateCustomAssetFromPrompt().catch((error) => {
      pushAi("bot", `Custom asset generation failed: ${error.message}`);
    });
  });
}
if (randomThemeBtn) {
  randomThemeBtn.addEventListener("click", applyRandomTheme);
}
if (addPalettePageBtn) {
  addPalettePageBtn.addEventListener("click", applyPalettePage);
}
if (favoritesOnlyToggle) {
  favoritesOnlyToggle.addEventListener("change", () => {
    assetPage = 1;
    saveDraft();
    renderAssetGallery();
  });
}
if (addAssetPackBtn) {
  addAssetPackBtn.addEventListener("click", addAssetPack);
}
if (assetPrevBtn) {
  assetPrevBtn.addEventListener("click", () => shiftAssetPage(-1));
}
if (assetNextBtn) {
  assetNextBtn.addEventListener("click", () => shiftAssetPage(1));
}
if (exportSnapshotBtn) {
  exportSnapshotBtn.addEventListener("click", exportStudioSnapshot);
}
if (importSnapshotBtn && importSnapshotInput) {
  importSnapshotBtn.addEventListener("click", () => importSnapshotInput.click());
  importSnapshotInput.addEventListener("change", async () => {
    const file = importSnapshotInput.files?.[0];
    if (!file) {
      return;
    }
    try {
      await importStudioSnapshot(file);
      pushAi("bot", "Studio snapshot imported successfully.");
    } catch (error) {
      pushAi("bot", `Snapshot import failed: ${error.message}`);
    } finally {
      importSnapshotInput.value = "";
    }
  });
}
if (startOrchestratorBtn) {
  startOrchestratorBtn.addEventListener("click", () => {
    runOrchestrator().catch((error) => {
      logOrchestrator(`Orchestrator error: ${error.message}`);
      setOrchestratorStatus("Error");
      orchestratorRunning = false;
    });
  });
}
if (stopOrchestratorBtn) {
  stopOrchestratorBtn.addEventListener("click", stopOrchestrator);
}
if (submitLiveChangeBtn) {
  submitLiveChangeBtn.addEventListener("click", submitLiveChange);
}

preview.addEventListener("dragover", (event) => {
  if (!developMode) {
    return;
  }
  event.preventDefault();
  preview.classList.add("drop-ready");
});

preview.addEventListener("dragleave", () => {
  preview.classList.remove("drop-ready");
});

preview.addEventListener("drop", (event) => {
  if (!developMode) {
    return;
  }
  event.preventDefault();
  preview.classList.remove("drop-ready");
  const id = event.dataTransfer?.getData("text/asset-id") || event.dataTransfer?.getData("text/plain");
  if (!id) {
    return;
  }
  const asset = findAssetById(id);
  if (!asset) {
    return;
  }
  const rect = preview.getBoundingClientRect();
  placeCursor = {
    x: (event.clientX - rect.left) / CM,
    y: (event.clientY - rect.top) / CM
  };
  applyAsset(asset);
});

askAiBtn.addEventListener("click", () => {
  const question = aiInput.value.trim();
  pushAi("user", question || "Teach me PromptLang");
  rememberAiEvent("user", question || "Teach me PromptLang");
  pushAi("system", "Thinking...");
  askAi("teach", question || "Teach me PromptLang")
    .then((answer) => {
      aiChat.lastElementChild?.remove();
      pushAi("bot", answer || "No response from AI.");
      rememberAiEvent("assistant", answer || "No response from AI.");
    })
    .catch((error) => {
      aiChat.lastElementChild?.remove();
      pushAi("bot", `AI error: ${error.message}. Falling back to local helper.`);
      pushAi("bot", teachResponse(question));
      rememberAiEvent("assistant", `Teach fallback used after error: ${error.message}`);
    });
});

generateAiBtn.addEventListener("click", () => {
  const prompt = aiInput.value.trim();
  pushAi("user", prompt || "Generate starter code");
  rememberAiEvent("user", prompt || "Generate starter code");
  pushAi("system", "Generating code...");
  askAi("generate", prompt || "Create a starter website")
    .then((generated) => {
      aiChat.lastElementChild?.remove();
      codeEditor.value = generated || generateFromPrompt(prompt);
      pushAi("bot", "Generated code inserted into editor. You can edit manually anytime.");
      rememberAiEvent("assistant", "Generated code from AI.");
      runProgram();
    })
    .catch((error) => {
      aiChat.lastElementChild?.remove();
      pushAi("bot", `AI error: ${error.message}. Using local generator.`);
      codeEditor.value = generateFromPrompt(prompt);
      rememberAiEvent("assistant", `Generation fallback used after error: ${error.message}`);
      runProgram();
    });
});

debugAiBtn.addEventListener("click", () => {
  pushAi("user", "Debug my current errors");
  rememberAiEvent("user", "Debug my current errors");
  pushAi("system", "Analyzing errors...");
  askAi("debug", "Find issues in this PromptLang code and suggest fixes")
    .then((answer) => {
      aiChat.lastElementChild?.remove();
      pushAi("bot", answer || buildDebugAdvice());
      rememberAiEvent("assistant", answer || "Returned local debug advice.");
    })
    .catch((error) => {
      aiChat.lastElementChild?.remove();
      pushAi("bot", `AI error: ${error.message}. Using local debugger.`);
      pushAi("bot", buildDebugAdvice());
      rememberAiEvent("assistant", `Debug fallback after error: ${error.message}`);
    });
});

testAiBtn.addEventListener("click", () => {
  pushAi("user", "Test AI connection");
  pushAi("system", "Testing provider...");
  askAi("teach", "Say: AI connected successfully")
    .then((answer) => {
      aiChat.lastElementChild?.remove();
      pushAi("bot", answer || "AI connected successfully.");
    })
    .catch((error) => {
      aiChat.lastElementChild?.remove();
      pushAi("bot", `Connection test failed: ${error.message}`);
    });
});

window.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "enter") {
    runProgram();
    return;
  }
  if (!developMode || !selectedNode) {
    return;
  }
  const step = event.shiftKey ? 10 : 2;
  const x = parseFloat(selectedNode.style.left || "0");
  const y = parseFloat(selectedNode.style.top || "0");
  if (event.key === "ArrowLeft") {
    selectedNode.style.left = `${Math.max(0, x - step)}px`;
    event.preventDefault();
  } else if (event.key === "ArrowRight") {
    selectedNode.style.left = `${x + step}px`;
    event.preventDefault();
  } else if (event.key === "ArrowUp") {
    selectedNode.style.top = `${Math.max(0, y - step)}px`;
    event.preventDefault();
  } else if (event.key === "ArrowDown") {
    selectedNode.style.top = `${y + step}px`;
    event.preventDefault();
  } else if ((event.key === "Delete" || event.key === "Backspace") && selectedNode) {
    deleteSelectedNode();
    event.preventDefault();
  }
});

aiInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    askAiBtn.click();
  }
});

codeEditor.addEventListener("input", () => {
  updateStats();
  updateTranspileCache();
  saveDraft();
  maybeAutoRun();
});

if (!loadDraft()) {
  setEditorSample("website");
} else {
  runProgram();
}

updateStats();
applyPreviewSize();
ensureModelDefault();
updateAiBadge();
renderPageOptions();
renderToolLibraryList();
setDevelopMode(developMode);
palettePresets = makePalettePresets();
assetsCatalog = buildAssetsCatalog();
if (customAssets.length > 0) {
  addAssetsIfMissing(customAssets);
}
if (loadedRealPacks.icon) {
  loadRealAssetPack("icon");
}
if (loadedRealPacks.template) {
  loadRealAssetPack("template");
}
if (loadedRealPacks.illustration) {
  loadRealAssetPack("illustration");
}
updateAssetSourceInfo();
renderPalettePresets();
renderAssetGallery();
pushHistoryState();
pushAi("bot", HELP.intro);
setOrchestratorStatus("Idle");
applyShareFromUrlIfAny();
updateTranspileCache();
