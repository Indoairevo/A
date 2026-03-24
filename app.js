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
const autoRunToggle = document.getElementById("autoRunToggle");
const insertModeBtn = document.getElementById("insertModeBtn");
const insertSampleBtn = document.getElementById("insertSampleBtn");
const toggleDocsBtn = document.getElementById("toggleDocsBtn");
const clearErrorsBtn = document.getElementById("clearErrorsBtn");
const editorStats = document.getElementById("editorStats");
const aiChat = document.getElementById("aiChat");
const aiInput = document.getElementById("aiInput");
const askAiBtn = document.getElementById("askAiBtn");
const generateAiBtn = document.getElementById("generateAiBtn");
const debugAiBtn = document.getElementById("debugAiBtn");
const docsPanel = document.querySelector(".docs-panel");
const extensionList = document.querySelector(".extensions");

const CM = 37.8;
let lastNode = null;
let variables = {};
const STORE_KEY = "promptlang-studio-v2";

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
    "Natural line: hello in bold size 30 color red at 2cm 3cm"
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
    previewSize: previewSize.value
  };
  localStorage.setItem(STORE_KEY, JSON.stringify(payload));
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

function applyPreviewSize() {
  preview.classList.remove("frame-desktop", "frame-tablet", "frame-mobile");
  preview.classList.add(`frame-${previewSize.value}`);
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

function parseWebsiteFrontend(lines, errors, exts) {
  let shouldApplyParticles = false;
  lines.forEach((raw, idx) => {
    const lineNo = idx + 1;
    const line = applyVariables(raw.trim());
    if (!line || line.startsWith("/") || line.startsWith("#")) {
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

function parse2D(lines, errors) {
  const canvas = document.createElement("div");
  canvas.style.position = "relative";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.minHeight = "260px";
  canvas.style.background = "#111";
  preview.appendChild(canvas);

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
      canvas.appendChild(node);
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
downloadBtn.addEventListener("click", downloadProgram);
previewSize.addEventListener("change", () => {
  applyPreviewSize();
  saveDraft();
});
modeSelect.addEventListener("change", () => {
  modeBadge.textContent = modeSelect.value;
  saveDraft();
  if (!codeEditor.value.trim()) {
    setEditorSample(modeSelect.value);
  }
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

askAiBtn.addEventListener("click", () => {
  const question = aiInput.value;
  pushAi("user", question || "Teach me PromptLang");
  pushAi("bot", teachResponse(question));
});

generateAiBtn.addEventListener("click", () => {
  const prompt = aiInput.value;
  pushAi("user", prompt || "Generate starter code");
  const generated = generateFromPrompt(prompt);
  codeEditor.value = generated;
  pushAi("bot", "Generated code inserted into editor. You can edit manually anytime.");
  runProgram();
});

debugAiBtn.addEventListener("click", () => {
  pushAi("user", "Debug my current errors");
  pushAi("bot", buildDebugAdvice());
});

window.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "enter") {
    runProgram();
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
pushAi("bot", HELP.intro);
