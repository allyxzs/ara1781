# ARA 1781 — Youth Sports Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1781 logo">

> Fun first: age-appropriate sessions where play leads and pressure stays out.

## What it does

Plans a youth sport session from age, minutes, group size, intensity and focus. It picks the age band, caps the recommended duration, splits the session into warm-up / skill / game / cool-down blocks, counts hydration breaks and coaching groups, and suggests activities that fit the age — flagging sessions that run too long or too intense for young players.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (offline, deterministic)

```console
$ ./bin/ara1781 demo
ARA 1781 Fun first: age-appropriate sessions where play leads and pressure stays out.
Age band: 8-11 junior
Planned minutes: 60
Water breaks: 3
Coaching groups: 2
- Cone tag chase (games) — ages 5-11
- Sharks and minnows (games) — ages 5-12
- Relay with ball skills (games) — ages 5-12
- Capture the flag (small field) (games) — ages 9-18
- Dribbling gates (skills) — ages 6-14
- Passing pairs ladder (skills) — ages 8-16
* Balanced session: duration and intensity fit the age band.
* Water available at every break; stop if a child feels unwell.
```

## Run it

```console
./bin/ara1781 serve        # http://127.0.0.1:17810
./bin/ara1781 plan exemplo/sessao.json
./bin/ara1781 grafico assets/grafico.svg
make check
```

Local only: the server binds to `127.0.0.1:17810`. No network calls, no telemetry, no dependencies — TypeScript standard library only. The web UI is fully trilingual (EN/PT/ES selector, preference saved in your browser, English by default).

## API

`GET /api/health` → `{"ok":true,"agente":"ara1781","porta":17810}` · `GET /api/demo` · `POST /api/plan` with the example JSON.

## Tests

`make check` runs the test suite (including trilingual UI/README coverage), regenerates the chart and diffs it byte-for-byte, and runs the demo plus the main command on the bundled example.

## Privacy

Everything runs on your machine. Your data never leaves `127.0.0.1`; the only stored preference is the UI language in localStorage.

## Honest limits

Planning aid only, not medical or coaching certification advice. Children must be supervised by qualified adults; adapt to the child, the weather and any health guidance from professionals. Activity list is a small built-in set.

## License

MIT © 2026 allyxzs
