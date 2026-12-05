<p align="center">
  <img src="assets/banner.svg" alt="Voidrain: a deep green terminal look for Claude" width="100%">
</p>

<p align="center">
  <b>Voidrain</b> puts slow green rain, near-black surfaces and a quiet server-room hum behind your Claude sessions.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Ftajalaoui%2Fvoidrain%2Fmain%2F.claude-plugin%2Fplugin.json&amp;query=%24.version&amp;label=version&amp;color=008236&amp;labelColor=0b120d&amp;style=flat-square" alt="Version">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-008236?style=flat-square&labelColor=0b120d" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/Claude-mod-008236?style=flat-square&labelColor=0b120d" alt="Claude mod">
</p>

<p align="center">
  <a href="#install">Install</a> ·
  <a href="#features">Features</a> ·
  <a href="#palette">Palette</a> ·
  <a href="#manage">Manage</a> ·
  <a href="#development">Development</a>
</p>

## Install

From a shell:

```bash
claude plugin install voidrain --marketplace tajalaoui/voidrain
```

Or in a terminal Claude Code session:

```text
/plugin install voidrain --marketplace tajalaoui/voidrain
```

In the desktop app, click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `tajalaoui/voidrain`, then **Add plugin**.

Start a new session to see it.

> [!IMPORTANT]
> Voidrain plays sound while it is enabled, including a continuous ambient hum. Check your volume before you start a session.

## Features

| Feature | What you get |
|---|---|
| 🎨 **Color and type** | Near-black surfaces, neon green accents and monospace text. Dark only. |
| 🌧️ **Digital rain** | Slow falling glyphs with a slight CRT curve, on desktop and mobile |
| 💬 **Messages** | Your prompts look like command lines. Replies and tool calls get green framing. |
| 🔊 **Sound** | Ambient hum, plus cues for sending, tool calls, finishing, questions and errors |
| ⌨️ **Terminal touches** | A `root@voidrain:~$` status line and a short greeting when a session starts |
| 👓 **Readability** | Tests check text contrast against the theme's surfaces and fills |

What you see depends on your Claude build and on where you use it. A build that refuses the sound or the text styles gets a simpler version of the theme. The banner above is artwork, not a screenshot.

## Palette

<p align="center">
  <img src="assets/palette.svg" alt="Voidrain palette: void #020403, panel #111a13, accent #00c853, neon #39ff88, text #d8f7e1, warning #ffd23f, danger #ff5c7a, cyan #3ee6ff" width="100%">
</p>

## Manage

Update to the latest version, then restart your session:

```bash
claude plugin marketplace update voidrain
```

```bash
claude plugin update voidrain@voidrain
```

Turn it off without removing it:

```bash
claude plugin disable voidrain@voidrain
```

Remove it:

```bash
claude plugin uninstall voidrain@voidrain
```

## Development

| File | Purpose |
|---|---|
| [`hooks/register.tsx`](hooks/register.tsx) | Applies the theme, status line, greeting and backdrop |
| [`hooks/look.ts`](hooks/look.ts) | Colors and message styles |
| [`hooks/scene.ts`](hooks/scene.ts) | The rain, drawn as SVG |
| [`hooks/crt.ts`](hooks/crt.ts) | The CRT curve and dark edges |
| [`hooks/sound.ts`](hooks/sound.ts) | Ambient layers and sound cues |
| [`hooks/look.test.ts`](hooks/look.test.ts) | Contrast and scene-limit tests |

Run these from a clone of the repository:

```bash
claude plugin validate .
```

```bash
claude plugin test .
```

Found a bug or have an idea? [Open an issue](https://github.com/tajalaoui/voidrain/issues).

## License

[MIT](LICENSE), except `hooks/make-colors.js` and `hooks/make-colors.d.ts`. These are generated helper files that come with Claude's mod-building tools. The MIT license here does not cover them.
