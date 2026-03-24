const modeSelect = document.getElementById("modeSelect");
const modeBadge = document.getElementById("modeBadge");
const codeEditor = document.getElementById("codeEditor");
const preview = document.getElementById("preview");
const errorList = document.getElementById("errorList");
const runBtn = document.getElementById("runBtn");
const insertModeBtn = document.getElementById("insertModeBtn");
const insertSampleBtn = document.getElementById("insertSampleBtn");
const clearErrorsBtn = document.getElementById("clearErrorsBtn");
const aiChat = document.getElementById("aiChat");
const aiInput = document.getElementById("aiInput");
const askAiBtn = document.getElementById("askAiBtn");
const generateAiBtn = document.getElementById("generateAiBtn");
const debugAiBtn = document.getElementById("debugAiBtn");

const CM = 37.8;
let lastNode = null;

const SAMPLES = {
  website: `/website
page color #1d3557
page background #f1faee
text "Hello builder" bold size 42 color #e63946 at 2cm 2cm
text "Write natural prompts to build UI" size 18 color #222 at 2cm 4cm
button "Launch" at 2cm 6cm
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
    "2D/3D: player/enemy/object commands build simple scene previews"
  ]
};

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
  runProgram();
}

function insertModeTag() {
  const mode = modeSelect.value;
  const tag = `/${mode}`;
  if (!codeEditor.value.includes(tag)) {
    codeEditor.value = `${tag}\n${codeEditor.value}`.trim();
  }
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

  const [, content, rest] = textMatch;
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
  lines.forEach((raw, idx) => {
    const lineNo = idx + 1;
    const line = raw.trim();
    if (!line || line.startsWith("/") || line.startsWith("#")) {
      return;
    }

    if (/^page\s+color\s+/i.test(line)) {
      const color = line.replace(/^page\s+color\s+/i, "").trim();
      preview.style.color = color;
      return;
    }

    if (/^page\s+background\s+/i.test(line)) {
      const bg = line.replace(/^page\s+background\s+/i, "").trim();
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

    addError(lineNo, `Unknown command: ${line}`, errors);
  });
}

function parseBackend(lines, errors, exts) {
  preview.style.padding = "0.8rem";
  preview.style.fontFamily = "JetBrains Mono, monospace";
  const title = document.createElement("h3");
  title.textContent = "Mock Backend Output";
  preview.appendChild(title);

  lines.forEach((raw, idx) => {
    const lineNo = idx + 1;
    const line = raw.trim();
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
    const item = document.createElement("pre");
    item.textContent = `${method.toUpperCase()} ${route}\n=> ${payload}`;
    preview.appendChild(item);
  });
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
    const line = raw.trim();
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
    const line = raw.trim();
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
}

function teachResponse(input) {
  const q = input.toLowerCase();
  if (!q.trim()) {
    return HELP.intro;
  }
  if (q.includes("text") || q.includes("bold")) {
    return "Use: text \"Hello\" bold size 40 color #222 at 2cm 3cm. at expects X and Y in cm.";
  }
  if (q.includes("backend") || q.includes("api")) {
    return "Backend format: api GET /users returns [{\"id\":1}] and enable API Mocker extension.";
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
modeSelect.addEventListener("change", () => {
  modeBadge.textContent = modeSelect.value;
  if (!codeEditor.value.trim()) {
    setEditorSample(modeSelect.value);
  }
});
insertModeBtn.addEventListener("click", insertModeTag);
insertSampleBtn.addEventListener("click", () => setEditorSample(modeSelect.value));
clearErrorsBtn.addEventListener("click", () => {
  errorList.innerHTML = "";
});
document.querySelectorAll(".ext-toggle").forEach((el) => {
  el.addEventListener("change", runProgram);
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

setEditorSample("website");
pushAi("bot", HELP.intro);
