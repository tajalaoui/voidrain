# Voidrain

A deep green terminal look for Claude, with quiet digital rain.

## What it changes

| Part | What you get |
|---|---|
| Colors and type | Near-black surfaces, neon green accents, monospace text. Dark only. |
| Backdrop | Slow green digital rain with a slight CRT curve, on desktop and mobile |
| Messages | Your messages look like command lines; replies and tool calls get green framing |
| Sound | A continuous, quiet ambient hum, plus cues for sending, tool calls, finishing, questions and errors |
| Extras | A `root@voidrain:~$` status line and a short message when a session starts |

> [!NOTE]
> Voidrain plays sound while it is enabled. Check your volume before you start a session.

Some parts depend on your Claude build and on where you use it. A build that refuses the sound or the text styles gets a simpler version of the theme.

## Install

In a terminal Claude Code session:

```text
/plugin install voidrain --marketplace tajalaoui/voidrain
```

From a shell:

```bash
claude plugin install voidrain --marketplace tajalaoui/voidrain
```

In the desktop app: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `tajalaoui/voidrain`, then **Add plugin**.

## Uninstall

```bash
claude plugin uninstall voidrain@voidrain
```

## Development

```bash
claude plugin validate .
```

```bash
claude plugin test .
```

## License

[MIT](LICENSE), except `hooks/make-colors.js` and `hooks/make-colors.d.ts`. These are generated helper files that come with Claude's mod-building tools. The MIT license here does not cover them.
