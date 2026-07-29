alias r := run
alias d := dev

run:
    deno run --allow-net main.ts

dev:
    deno task dev
