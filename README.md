# PromptLang Studio (Prototype v3)

A simple Notepad-style web app where users can type a prompt-like language to create:

- Website / frontend UI
- Backend API mock outputs
- 2D and 3D mini scene previews
- Basic animations

It also includes:

- Top selector for creation mode (`/website`, `/backend`, `/game2d`, etc.)
- Built-in AI assistant panel (teach, generate code, debug suggestions)
- Live preview panel
- Error/debug panel
- Extension/addon toggles (forms, charts, particles, physics, api mock)
- Auto-run while typing
- Draft autosave in browser local storage
- Format and download actions
- Natural text command support
- Device preview switch (desktop, tablet, mobile)
- Snippet bar for one-click command insertion
- UI Kit commands (hero, badge), form input command, and particle effects
- Backend JSON validation for API payloads
- Real AI integration (OpenAI, Gemini, Groq) with local fallback
- Develop+ mode with left tools, center app canvas, and right AI assistant
- Existing app upgrade flow from uploaded zip/doc/code files
- Visual drag-and-place builder with optional background code generation
- LLM training dataset pair builder and JSONL export

## Run

1. Open [index.html](index.html) in your browser.
2. Or run a static server from the repository root:

```bash
python3 -m http.server 8080
```

Then open: `http://localhost:8080`

## Files

- [index.html](index.html): Main UI layout
- [styles.css](styles.css): Styling and responsive layout
- [app.js](app.js): Language parser, renderer, AI helper logic

## PromptLang Quick Examples

### Website

```txt
/website
set name "Creator"
page color #1d3557
page background #f1faee
title "$name Portfolio"
text "Hello" bold size 42 color #e63946 at 2cm 2cm
hello in bold size 24 color #0f172a at 2cm 3.5cm
button "Launch" at 2cm 6cm
card "Fast Build" "Prompt-like coding" at 9cm 4cm
hero "PromptLang Studio" "One language, many outputs"
badge "v3" at 2cm 1.2cm
input "Your email" at 2cm 7cm width 7cm
particles on
form login
chart bar 20,45,70
```

### Backend

```txt
/backend
api GET /users returns [{"id":1,"name":"Ada"}]
api POST /login returns {"token":"abc"}
```

### 2D Game

```txt
/game2d
scene color #101820
player square color cyan at 50 120
enemy circle color tomato at 240 80
```

### 3D Game (simple mock preview)

```txt
/game3d
scene color #0b1020
object cube color #22d3ee at 60 70 size 60
object sphere color #f472b6 at 180 130 size 44
```

## Notes

- This is a prototype language and renderer designed for ease of learning.
- Users can manually edit generated code in the editor.
- The built-in AI panel is rule-based and local in this prototype.

## New Commands

- `set key "value"` : create a variable
- `title "My App"` : set page title
- `page colour red` : color alias (`colour` supported)
- `page bg #f1f5f9` : background alias (`bg` supported)
- `card "Title" "Body" at 8cm 3cm` : render card block
- `hello in bold size 30 color red at 2cm 3cm` : natural-language text line
- `hero "Title" "Subtitle"` : render hero block (UI Kit)
- `badge "Text" at 2cm 1cm` : render pill badge (UI Kit)
- `input "Email" at 2cm 7cm width 7cm` : render single input field (Forms)
- `particles on` : apply animated particle overlay (Particles FX)

## Easiest Prompt-Style Lines

These are converted automatically into PromptLang commands:

- `make page red`
- `make background #f8fafc`
- `say Welcome to my app`
- `heading My Portfolio`
- `subtitle Build and launch faster`
- `add button Start`

## Develop+ No-Code Flow

1. Click `Develop+`.
2. Choose build target (`website`, `backend`, `fullstack`, etc.).
3. Use visual controls (text, box, images, media, links, pages).
4. Drag elements in preview like a slide editor.
5. Keep `Write code in background` enabled to auto-generate PromptLang commands.

### Advanced Develop+ Features

- Snap/Grid controls for cleaner placement
- Undo/Redo history for design operations
- Templates: Landing, Dashboard, Ecommerce, SaaS
- Layout studio: align left/center/right/top/middle/bottom
- Layer order: bring front/send back
- Duplicate/Delete selected element
- Keyboard nudging with arrow keys (Shift for faster)
- Export current page as standalone HTML
- Asset Studio with 1000+ generated assets across gradients, boxes, shapes, sections, and badges
- Asset category filter + search + one-click apply to canvas
- Random theme generator and colorful palette presets
- Asset gallery pagination for smoother browsing at scale
- Favorites system for saving and reusing preferred assets
- Add Asset Pack action to place multiple assets in one click
- Studio Snapshot export/import for full workspace state restore
- Real built-in packs: SVG icon pack, template pack, and illustration pack
- Source filter to browse generated assets vs real packs
- Drag assets directly from gallery onto the preview canvas in Develop+
- Add internet assets by URL and keep them permanently in local asset memory
- Generate custom assets from prompt and reuse them across sessions
- AI Orchestrator mode with parallel workers, multi-cycle auto-improve loop, live change queue, and auto-test per cycle
- Multi-provider real AI support: OpenAI, Groq, Gemini, xAI, Claude, DeepSeek, plus Swarm mode
- Shared AI memory so workers can reuse prior context and mistakes
- Advanced animation/game commands: shake/spin/float/neon, camera shake, gravity, object movement, bloom/post effects
- Full project ZIP export with PromptLang transpilation outputs for web + popular languages (Python, Java, C, C++, C#, Go, PHP, Ruby)
- Auto background transpilation while typing (PromptLang -> export targets cache)
- Download button now exports a multi-language ZIP directly
- Extra export targets included: TypeScript and Next.js starter
- Browser runtime export included so raw PromptLang can run in browser via `web/runtime/prompt-runtime.html`
- Multi-file import (including ZIP and code files) with conversion into PromptLang
- Preview-only share links so others can view generated output without editor access

### Reliability Sweep

- Built-in diagnostics check integrated in development workflow
- Current workspace diagnostics: no errors found after latest feature pass

### Existing App Upgrade

- Upload `.zip` or documentation/code file.
- Click `Analyze Upload`.
- AI (or local fallback) generates modernization PromptLang code.

### Backend Builder

- Select method + route + payload.
- Optionally attach API key/token note.
- Endpoint command is auto-generated in PromptLang.

### LLM Training Dataset

- Add instruction/output pairs.
- Export as `.jsonl` for fine-tuning pipelines.

## Studio Upgrades

- `Auto Run`: compile preview while typing
- `Format`: trims and normalizes command spacing
- `Download`: exports current script as `.plang`
- `Show Docs`: toggles command docs panel
- `Preview Size`: switch between desktop, tablet, and mobile preview width
- `Snippet Bar`: click snippets to insert valid commands instantly

## Real AI Setup

In the AI panel:

1. Select provider (`OpenAI`, `Google Gemini`, or `Groq`).
2. Enter model (or leave default).
3. Paste API key.
4. Enable `Use Real AI`.
5. Click `Test AI`.

If real AI fails, the app automatically falls back to local built-in AI.

Note: API keys are stored in browser local storage for this prototype.
