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

## Studio Upgrades

- `Auto Run`: compile preview while typing
- `Format`: trims and normalizes command spacing
- `Download`: exports current script as `.plang`
- `Show Docs`: toggles command docs panel
- `Preview Size`: switch between desktop, tablet, and mobile preview width
- `Snippet Bar`: click snippets to insert valid commands instantly
