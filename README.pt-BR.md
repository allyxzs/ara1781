# ARA 1781 — Planejador de Esporte Juvenil

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1781 logo">

> Diversão primeiro: sessões adequadas à idade, com brincadeira na frente e sem pressão.

## O que faz

Planeja uma sessão de esporte juvenil a partir de idade, minutos, tamanho do grupo, intensidade e foco. Define a faixa etária, limita a duração recomendada, divide a sessão em aquecimento / técnica / jogo / volta à calma, conta pausas de hidratação e grupos por treinador e sugere atividades adequadas à idade — sinalizando sessões longas ou intensas demais.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (offline, determinística)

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

## Como rodar

```console
./bin/ara1781 serve        # http://127.0.0.1:17810
./bin/ara1781 plan exemplo/sessao.json
./bin/ara1781 grafico assets/grafico.svg
make check
```

Só local: o servidor escuta em `127.0.0.1:17810`. Sem rede, sem telemetria, sem dependências — só biblioteca padrão de TypeScript. A interface web é trilíngue completa (seletor EN/PT/ES, preferência salva no navegador, inglês padrão).

## API

`GET /api/health` → `{"ok":true,"agente":"ara1781","porta":17810}` · `GET /api/demo` · `POST /api/plan` with the example JSON.

## Testes

`make check` roda os testes (incluindo cobertura trilíngue de UI/READMEs), regenera o gráfico e compara byte a byte, e roda a demo mais o comando principal no exemplo incluído.

## Privacidade

Tudo roda na sua máquina. Seus dados nunca saem de `127.0.0.1`; a única preferência guardada é o idioma da interface no localStorage.

## Limites honestos

Apenas ajuda de planejamento, não é orientação médica nem certificação de treinador. Crianças devem ser supervisionadas por adultos qualificados; adapte à criança, ao clima e às orientações de profissionais de saúde. A lista de atividades é pequena e interna.

## Licença

MIT © 2026 allyxzs
