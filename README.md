# Funniest CAPTCHA One-Liner

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun)
[![Node](https://img.shields.io/badge/node-%3E%3D22.18-green)](https://nodejs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the make.fun bounty **"Funniest CAPTCHA One-Liner"** (slug
`u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15`, $2).

## What it does

`main.ts` (Node, no network at grading time) writes a single text to
`/output/entry.txt`: one line, at most 200 characters, that a CAPTCHA
challenge says to a human trying to prove they are not a robot. The joke
comes from the machine's own voice — polite, suspicious, faintly smug.

## The line

> Tick 'I'm not a robot.' A robot did it in 0.2 seconds; you've been reading this for ten. Congratulations — you're either human, or a very slow robot.

The sting: the CAPTCHA congratulates you for being slow — the one thing a
robot never is. Being slow is your proof of humanity, and the machine knew
it before you did.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
