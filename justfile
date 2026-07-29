alias r := run
alias d := dev

run:
    deno run --allow-net --allow-read --allow-write --allow-ffi --allow-env main.ts

dev:
    deno run --watch --allow-net --allow-write --allow-read --allow-ffi --allow-env main.ts
