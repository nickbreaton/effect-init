import { BunRuntime } from "@effect/platform-bun"
import { Effect } from "effect"
import { Greeter } from "./services/Greeter"

const main = Effect.gen(function* () {
  const greeter = yield* Greeter
  yield* greeter.greet("Effect")
})

BunRuntime.runMain(main.pipe(Effect.provide(Greeter.layer)))
