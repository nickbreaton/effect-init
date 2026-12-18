# Effect Init

Use Node.js 24+ and Bun. Node runs the TypeScript source directly.

```sh
bun install
bun run start
```

[main.ts](src/main.ts) provides the [Greeter](src/services/Greeter.ts) layer and runs the program with `NodeRuntime.runMain`.

Use `bun run dev` to restart on changes. Run `bun run check` to typecheck and lint.

`bun install` patches the local TypeScript and Oxlint binaries for Effect. Zed uses the patched TypeScript server. Run `bun run lint` for Effect diagnostics and anti-slop checks.
