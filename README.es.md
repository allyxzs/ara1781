# ARA 1781 — Planificador de Deporte Juvenil

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1781 logo">

> Diversión primero: sesiones adecuadas a la edad, con juego al frente y sin presión.

## Qué hace

Planifica una sesión de deporte juvenil según edad, minutos, tamaño del grupo, intensidad y enfoque. Define la franja de edad, limita la duración recomendada, divide la sesión en calentamiento / técnica / juego / vuelta a la calma, cuenta pausas de hidratación y grupos por entrenador y sugiere actividades adecuadas a la edad, señalando sesiones demasiado largas o intensas.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (sin conexión, determinista)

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

## Cómo ejecutarlo

```console
./bin/ara1781 serve        # http://127.0.0.1:17810
./bin/ara1781 plan exemplo/sessao.json
./bin/ara1781 grafico assets/grafico.svg
make check
```

Solo local: el servidor escucha en `127.0.0.1:17810`. Sin red, sin telemetría, sin dependencias: solo biblioteca estándar de TypeScript. La interfaz web es trilingüe completa (selector EN/PT/ES, preferencia guardada en el navegador, inglés por defecto).

## API

`GET /api/health` → `{"ok":true,"agente":"ara1781","porta":17810}` · `GET /api/demo` · `POST /api/plan` with the example JSON.

## Pruebas

`make check` ejecuta las pruebas (incluida la cobertura trilingüe de UI/READMEs), regenera el gráfico y lo compara byte a byte, y ejecuta la demo más el comando principal con el ejemplo incluido.

## Privacidad

Todo corre en tu máquina. Tus datos nunca salen de `127.0.0.1`; la única preferencia guardada es el idioma de la interfaz en localStorage.

## Límites honestos

Solo ayuda de planificación, no es consejo médico ni certificación de entrenador. Los niños deben estar supervisados por adultos calificados; adapta a cada niño, al clima y a la orientación de profesionales de salud. La lista de actividades es pequeña e interna.

## Licencia

MIT © 2026 allyxzs
